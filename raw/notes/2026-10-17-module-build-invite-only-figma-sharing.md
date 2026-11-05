# Рішення про реєстрацію і Figma sharing — 2026-10-17

Відповідь Богдана після release/recovery gates f898290:

> 1. Реєстрація — лише за запрошення
> 2. Посилання на вибрані сторінки має приховувати решту документа на сервері? - має прцювати так як у фігмі

Перше рішення однозначне: закрита реєстрація. Заборона має діяти на сервері, не лише приховувати кнопку.
Наявні акаунти не видаляти. Invite admission і доступ до команди/файла — окремі перевірки.

Для другого перевірено офіційне джерело Figma 2026-10-17:
https://help.figma.com/hc/en-us/articles/360040531773-Share-files-and-prototypes

Figma розділяє file sharing і prototype-only sharing. Посилання на вибраний frame/node відкриває
відповідне місце файла; не описане як окремий page-level дозвіл. Prototype-only призначений для
перегляду без доступу до повного design file; ця можливість на paid plans. Starter presentation link
дозволяє відкрити source file. Уже наявні ширші права не слід плутати з правами самого посилання.
Це документація продукту, не аналіз мережевого протоколу чи доказ того, які байти передає Figma.

Інтерпретація для module.build (план, не вже реалізований стан):
- file access має view/edit permissions, посилання на page/frame лише навігація;
- окремий обмежений preview/prototype access не надає вихідний документ; сервер не повинен віддавати
  весь Yjs document гостю й покладатися на UI filter. Не називати current page selection Figma page ACL;
- реєстрація лише за дійсним запрошенням, а можливість гостьового перегляду визначається share permission,
  не наявністю відкритої реєстрації. Це не дозвіл зробити всі файли публічними.

Read-only code check: auth.ts усе ще дозволяє email/password signup; invitations.ts має email-bound
tokens на 7 днів і окреме accept. documents.ts за share token усе ще відкриває весь file read-only,
share.ts pages — список для view mode. Отже обидві зміни ще потребують implementation/regression tests.
Цим записом runtime код не змінено. Вибір private/public registration вирішено; bootstrap першого owner,
token expiry/revocation/reuse, server-side preview projection та недопущення витоку metadata/assets
треба включити в реалізацію. Старі питання offline/restore, SLO/RPO/RTO цим не вирішені.
