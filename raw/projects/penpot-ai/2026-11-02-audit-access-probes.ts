// Audit probes assert the observed defect, not the desired policy.
async function auditPrivateProject() {
  const editor = await signup();
  await sql`insert into team_members(team_id,user_id,role) values (${teamA},${editor.id},'editor')`;
  const made = await request(`/teams/${teamA}/projects`, alice, "POST", { name: "Audit private project" });
  expect(made.status).toBe(201);
  const project = (await made.json()).id;
  const file = await createFile(alice, project);
  expect((await request(`/files/${file}/share`, alice, "PATCH", { teamAccess: "project", access: "invited" })).status).toBe(200);
  expect((await request(`/files/${file}`, editor)).status).toBe(404);
  return { editor, project, file };
}

test("AUDIT-P1 project move exposes a file denied individually", async () => {
  const { editor, project, file } = await auditPrivateProject();
  const target = await personalProject(editor);
  const moved = await request(`/projects/${project}/move`, editor, "POST", { teamId: target.team });
  expect(moved.status).toBe(204);
  const after = await request(`/files/${file}`, editor);
  expect(after.status).toBe(200);
  expect((await after.json()).role).toBe("owner");
  expect((await request(`/files/${file}`, alice)).status).toBe(404);
  console.info("AUDIT-P1", JSON.stringify({ before: 404, move: 204, attackerAfter: 200, formerOwnerAfter: 404 }));
});

test("AUDIT-P2 private file pixels can be read without file scope", async () => {
  const { editor, file } = await auditPrivateProject();
  const upload = await fetch(`${base}/api/assets?file=${file}`, { method: "POST", headers: { cookie: alice.cookie, origin: ORIGIN, "content-type": "image/png" }, body: syntheticPng });
  expect(upload.status).toBe(201);
  const { id } = await upload.json();
  const scoped = await request(`/assets/${id}?file=${file}`, editor);
  const plain = await request(`/assets/${id}`, editor);
  expect(scoped.status).toBe(404);
  expect(plain.status).toBe(200);
  expect(Buffer.from(await plain.arrayBuffer())).toEqual(syntheticPng);
  console.info("AUDIT-P2", JSON.stringify({ file: 404, scopedAsset: scoped.status, unscopedAsset: plain.status, pixelsMatch: true }));
});

test("AUDIT-P3 trash reveals and permanently deletes a private file", async () => {
  const { editor, file } = await auditPrivateProject();
  expect((await request(`/teams/${teamA}/files/trash`, alice, "POST", { ids: [file] })).status).toBe(204);
  const trash = await (await request(`/teams/${teamA}/trash`, editor)).json();
  expect(trash.projects.flatMap((p: { files: { id: string }[] }) => p.files).some((f: { id: string }) => f.id === file)).toBe(true);
  const removed = await request(`/teams/${teamA}/trash`, editor, "DELETE");
  expect(removed.status).toBe(204);
  expect(await sql`select id from files where id=${file}`).toHaveLength(0);
  console.info("AUDIT-P3", JSON.stringify({ privateFileListedInTrash: true, emptyTrash: removed.status, remainingRows: 0 }));
});

test("AUDIT-P4 an inviter can impersonate an unregistered email and read another workspace's file", async () => {
  const victim = `victim-${randomUUID()}@example.test`;
  const target = await createFile(alice, projectA);
  expect((await request(`/files/${target}/members`,alice,"POST",{emails:[victim],role:"editor"})).status).toBe(201);
  // Bob only knows the email, never reads the target invitation, mailbox, or DB token.
  expect((await request(`/files/${target}`,bob)).status).toBe(404);
  const invited = await request(`/teams/${teamB}/invitations`,bob,"POST",{emails:[victim],role:"viewer"});
  expect(invited.status).toBe(201);
  const invitations = await (await request(`/teams/${teamB}/invitations`,bob)).json();
  const own = invitations.find((r: {email: string})=>r.email===victim);
  expect(own).toBeTruthy();
  const {url} = await (await request(`/teams/${teamB}/invitations/${own.id}/link`,bob)).json();
  const token = new URL(url).pathname.split('/').at(-1)!;
  const signup = await fetch(`${base}/api/auth/sign-up/email`,{method:"POST",headers:{origin:ORIGIN,"content-type":"application/json","x-module-invitation":token,"x-forwarded-for":"198.51.100.240"},body:JSON.stringify({email:victim,password:"Attacker-chosen-password-123!",name:"Fake victim"})});
  expect(signup.status).toBe(200);
  const account = await signup.json();
  expect(account.user.emailVerified).toBe(false);
  const cookie=signup.headers.getSetCookie().map((v:string)=>v.split(';')[0]).join('; ');
  const impostor={id:account.user.id,token:account.token,cookie};
  const read=await request(`/files/${target}`,impostor);
  expect(read.status).toBe(200);
  expect((await read.json()).role).toBe('editor');
  const version=await request(`/files/${target}/versions`,impostor,'POST',{label:'Impersonated access'});
  expect(version.status).toBe(201);
  console.info('AUDIT-P4',JSON.stringify({attackerBefore:404,signup:200,emailVerified:false,victimFile:200,role:'editor',versionCreated:201}));
});
