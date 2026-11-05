# module.build $7 user / $20 admin economics — 2026-11-03

User: «але ми не можемо брати стілкьи як фігма», then «розразуй наприклад 7$ за корисутвача і 20$ за адміна».
This steers the prior subscription calculation toward lower role-based USD pricing. “Наприклад” is a scenario, not final tariff approval or permission to implement checkout. Previous EUR19/29/49 recommendation is no longer the active pricing recommendation; preserve it as historical sensitivity.

## Assumptions

Monthly prices in USD before buyer sales tax. $20 includes the admin's editor seat (not $27), regular users counted separately. Example workspaces have one billed admin each and one consolidated monthly payment. Each additional billed admin would also be $20; no assumption that every admin privilege must be a new paid seat is implemented. Whether an admin subscription is mandatory for a standalone account remains a product-design question, not silently settled here. All example teams do have one.

AI paid separately by the customer, as a stated modeling assumption, not an answered user preference. Fixed budget $60/month is a NEW planning allowance for hosting, backups and service overhead, not an exact conversion of prior EUR50 or a verified invoice. Variable allowance $3/person/month: $2.50 support (5min at$30/hour) +$0.50 storage/traffic. This is USD and not the earlier EUR allowance. No measured unit support/storage cost. Refund/collection reserve2% revenue, payment5% +$0.50 per TEAM invoice, not per seat.

https://www.paddle.com/pricing rechecked2026-11-03:5%+50c per checkout; under$10 product pricing can require bespoke pricing. Consolidated example invoices start at$20. Actual checkout/payout/tax/FX quote not verified and no provider selected. Main model fee base is listed price before buyer VAT; fees on added tax can reduce real proceeds.

Revenue R=7U+20A; contribution=.93R-3(U+A)-.50T; balance=contribution-60. U=ordinary paid users, A=paid admins, T=team invoices per month. Includes owner support opportunity cost, excludes acquisition, initial onboarding, development, business/owner taxes and initial migration. Paid seats ≠ concurrent server sessions. Billing roles, mandatory admin policy, caps or checkout not implemented.

Per extra ordinary user on same team: $3.51 contribution before fixed overhead/AI; admin $15.60 before allocating invoice flat fee. One-admin team with5users: R55, payment3.25, reserve1.10, support/storage18; contribution32.65. Separately billing every seat would lower team contribution to30.15, because of5additional50c charges. Consolidated billing is a modeling choice/recommendation, not existing verified billing behavior.

## Results

```json
{
  "assumptions": {
    "currency": "USD",
    "prices": "7 user / 20 admin monthly, excluding buyer tax",
    "admin_includes_seat": true,
    "one_admin_per_example_team": true,
    "one_payment_per_team": true,
    "fee_pct": 5,
    "fee_per_team": 0.5,
    "refund_reserve_pct": 2,
    "variable_per_person": 3,
    "support": 2.5,
    "storage_reserve": 0.5,
    "fixed_budget": 60,
    "fixed_budget_is_assumption_not_eur_conversion": true,
    "AI_paid_by_customer": true,
    "tax_acquisition_development_excluded": true
  },
  "profiles": [
    {
      "users_per_team": 0,
      "admins_per_team": 1,
      "team_revenue": 20,
      "team_contribution": 15.1,
      "teams_break_even": 4,
      "teams_for_2000": 137,
      "teams_for_5000": 336
    },
    {
      "users_per_team": 1,
      "admins_per_team": 1,
      "team_revenue": 27,
      "team_contribution": 18.61,
      "teams_break_even": 4,
      "teams_for_2000": 111,
      "teams_for_5000": 272
    },
    {
      "users_per_team": 3,
      "admins_per_team": 1,
      "team_revenue": 41,
      "team_contribution": 25.63,
      "teams_break_even": 3,
      "teams_for_2000": 81,
      "teams_for_5000": 198
    },
    {
      "users_per_team": 5,
      "admins_per_team": 1,
      "team_revenue": 55,
      "team_contribution": 32.65,
      "teams_break_even": 2,
      "teams_for_2000": 64,
      "teams_for_5000": 155
    },
    {
      "users_per_team": 10,
      "admins_per_team": 1,
      "team_revenue": 90,
      "team_contribution": 50.2,
      "teams_break_even": 2,
      "teams_for_2000": 42,
      "teams_for_5000": 101
    },
    {
      "users_per_team": 20,
      "admins_per_team": 1,
      "team_revenue": 160,
      "team_contribution": 85.3,
      "teams_break_even": 1,
      "teams_for_2000": 25,
      "teams_for_5000": 60
    }
  ],
  "five_user_teams": [
    {
      "users": 5,
      "admins": 1,
      "teams": 1,
      "total_seats": 6,
      "revenue": 55.0,
      "fee": 3.25,
      "refund_reserve": 1.1,
      "support_storage": 18.0,
      "ai": 0.0,
      "contribution": 32.65,
      "balance": -27.35
    },
    {
      "users": 10,
      "admins": 2,
      "teams": 2,
      "total_seats": 12,
      "revenue": 110.0,
      "fee": 6.5,
      "refund_reserve": 2.2,
      "support_storage": 36.0,
      "ai": 0.0,
      "contribution": 65.3,
      "balance": 5.3
    },
    {
      "users": 25,
      "admins": 5,
      "teams": 5,
      "total_seats": 30,
      "revenue": 275.0,
      "fee": 16.25,
      "refund_reserve": 5.5,
      "support_storage": 90.0,
      "ai": 0.0,
      "contribution": 163.25,
      "balance": 103.25
    },
    {
      "users": 50,
      "admins": 10,
      "teams": 10,
      "total_seats": 60,
      "revenue": 550.0,
      "fee": 32.5,
      "refund_reserve": 11.0,
      "support_storage": 180.0,
      "ai": 0.0,
      "contribution": 326.5,
      "balance": 266.5
    },
    {
      "users": 100,
      "admins": 20,
      "teams": 20,
      "total_seats": 120,
      "revenue": 1100.0,
      "fee": 65.0,
      "refund_reserve": 22.0,
      "support_storage": 360.0,
      "ai": 0.0,
      "contribution": 653.0,
      "balance": 593.0
    },
    {
      "users": 250,
      "admins": 50,
      "teams": 50,
      "total_seats": 300,
      "revenue": 2750.0,
      "fee": 162.5,
      "refund_reserve": 55.0,
      "support_storage": 900.0,
      "ai": 0.0,
      "contribution": 1632.5,
      "balance": 1572.5
    },
    {
      "users": 320,
      "admins": 64,
      "teams": 64,
      "total_seats": 384,
      "revenue": 3520.0,
      "fee": 208.0,
      "refund_reserve": 70.4,
      "support_storage": 1152.0,
      "ai": 0.0,
      "contribution": 2089.6,
      "balance": 2029.6
    },
    {
      "users": 500,
      "admins": 100,
      "teams": 100,
      "total_seats": 600,
      "revenue": 5500.0,
      "fee": 325.0,
      "refund_reserve": 110.0,
      "support_storage": 1800.0,
      "ai": 0.0,
      "contribution": 3265.0,
      "balance": 3205.0
    },
    {
      "users": 775,
      "admins": 155,
      "teams": 155,
      "total_seats": 930,
      "revenue": 8525.0,
      "fee": 503.75,
      "refund_reserve": 170.5,
      "support_storage": 2790.0,
      "ai": 0.0,
      "contribution": 5060.75,
      "balance": 5000.75
    }
  ],
  "one_large_team": [
    {
      "users": 10,
      "admins": 1,
      "teams": 1,
      "total_seats": 11,
      "revenue": 90.0,
      "fee": 5.0,
      "refund_reserve": 1.8,
      "support_storage": 33.0,
      "ai": 0.0,
      "contribution": 50.2,
      "balance": -9.8
    },
    {
      "users": 12,
      "admins": 1,
      "teams": 1,
      "total_seats": 13,
      "revenue": 104.0,
      "fee": 5.7,
      "refund_reserve": 2.08,
      "support_storage": 39.0,
      "ai": 0.0,
      "contribution": 57.22,
      "balance": -2.78
    },
    {
      "users": 13,
      "admins": 1,
      "teams": 1,
      "total_seats": 14,
      "revenue": 111.0,
      "fee": 6.05,
      "refund_reserve": 2.22,
      "support_storage": 42.0,
      "ai": 0.0,
      "contribution": 60.73,
      "balance": 0.73
    },
    {
      "users": 20,
      "admins": 1,
      "teams": 1,
      "total_seats": 21,
      "revenue": 160.0,
      "fee": 8.5,
      "refund_reserve": 3.2,
      "support_storage": 63.0,
      "ai": 0.0,
      "contribution": 85.3,
      "balance": 25.3
    },
    {
      "users": 100,
      "admins": 1,
      "teams": 1,
      "total_seats": 101,
      "revenue": 720.0,
      "fee": 36.5,
      "refund_reserve": 14.4,
      "support_storage": 303.0,
      "ai": 0.0,
      "contribution": 366.1,
      "balance": 306.1
    }
  ],
  "ai_sensitivity": [
    {
      "users": 5,
      "admins": 1,
      "teams": 1,
      "total_seats": 6,
      "revenue": 55.0,
      "fee": 3.25,
      "refund_reserve": 1.1,
      "support_storage": 18.0,
      "ai": 0.0,
      "contribution": 32.65,
      "balance": -27.35
    },
    {
      "users": 5,
      "admins": 1,
      "teams": 1,
      "total_seats": 6,
      "revenue": 55.0,
      "fee": 3.25,
      "refund_reserve": 1.1,
      "support_storage": 18.0,
      "ai": 6.0,
      "contribution": 26.65,
      "balance": -33.35
    },
    {
      "users": 5,
      "admins": 1,
      "teams": 1,
      "total_seats": 6,
      "revenue": 55.0,
      "fee": 3.25,
      "refund_reserve": 1.1,
      "support_storage": 18.0,
      "ai": 18.0,
      "contribution": 14.65,
      "balance": -45.35
    },
    {
      "users": 5,
      "admins": 1,
      "teams": 1,
      "total_seats": 6,
      "revenue": 55.0,
      "fee": 3.25,
      "refund_reserve": 1.1,
      "support_storage": 18.0,
      "ai": 30.0,
      "contribution": 2.65,
      "balance": -57.35
    }
  ],
  "support_30_min_team": -42.35,
  "separate_payments_team": 30.15
}
```

One team:13ordinary+1admin is first integer mix covering$60 with that single admin:14total seats, revenue111, balance0.73.12ordinary+1admin remains-2.78. For one-admin teams of5ordinary users,2teams/12total seats leave5.30,64teams/384total seats leave2029.60,155teams/930total seats leave5000.75. Higher targets hold infrastructure budget constant; extra costs and actual capacity require revalidation. Model for1admin+10users:2teams break even,42teams target2000; no claim larger teams are more likely to buy.

Blended customer price for1admin+5users=$55/6=$9.17/person, not$7 for every participant.1admin+1user=$27/2=$13.50/person. Need describe admin/workspace value clearly; do not equate this role model to a feature-identical Figma plan.

Sensitivity: if AI costs$5/person,1+5team contribution falls32.65→2.65 before general overhead; at$3 it is14.65. At30minutes support/person instead of5, the same team contribution is-42.35 even before fixed overhead. Self-service onboarding and bounded support/storage matter more with$7 seats. Reserve$3 is modeled opportunity cost, not necessarily immediate cash spend.

For a hypothetical5%monthly team churn and CAC50/team,1+5team steady-state replacement allowance2.50/team/month; effective contribution30.15. To leave2000 after this ongoing acquisition plus60fixed needsceil(2060/30.15)=69teams. Initial acquisition excluded; churn/CAC unmeasured. No data support a purchase conversion rate or exact future signup volume.

Optional annual scenario (not proposed as a new promise):10-month price per year gives1admin200+5users70=550/year; one5%+.50payment,2%reserve,6*3*12variable =294.5 contribution/year,24.54/month. This is lower than32.65monthly and needs84such annual teams to leave2000/month equivalent. No annual billing implemented.

Previous capacity/backup evidence from raw/projects/penpot-ai/2026-11-03-module-build-server-economics.md reused as dated context; no new server probe/load or product modifications. Existing30full-local-copy issue remains. The formula is financial sensitivity, not a claim that the current server handles384or930active users. No new cross-project decision, purchase or deployment.

## Reproducibility

Local-only output/module-build-role-pricing-2026-11-03/calculate.py and model.json. Arithmetic uses Python Decimal; assertions check team revenue/contribution and one-team break-even neighbors.

```python
from decimal import Decimal as D, ROUND_CEILING
from pathlib import Path
import json
O=Path(__file__).parent
F=D(60)
def calc(users,admins,teams,ai=0):
 r=D(7)*users+D(20)*admins
 fee=r*D('.05')+D('.5')*teams
 reserve=r*D('.02')
 variable=D(3)*(users+admins)
 return dict(users=users,admins=admins,teams=teams,total_seats=users+admins,revenue=float(r),fee=float(fee),refund_reserve=float(reserve),support_storage=float(variable),ai=float(D(ai)*(users+admins)),contribution=float(r-fee-reserve-variable-D(ai)*(users+admins)),balance=float(r-fee-reserve-variable-D(ai)*(users+admins)-F))
def ceil(x):return int(x.to_integral_value(rounding=ROUND_CEILING))
profiles=[]
for u in [0,1,3,5,10,20]:
 c=D(str(calc(u,1,1)['contribution']))
 profiles.append(dict(users_per_team=u,admins_per_team=1,team_revenue=7*u+20,team_contribution=float(c),teams_break_even=ceil(F/c),teams_for_2000=ceil((F+2000)/c),teams_for_5000=ceil((F+5000)/c)))
m={'assumptions':{'currency':'USD','prices':'7 user / 20 admin monthly, excluding buyer tax','admin_includes_seat':True,'one_admin_per_example_team':True,'one_payment_per_team':True,'fee_pct':5,'fee_per_team':.5,'refund_reserve_pct':2,'variable_per_person':3,'support':2.5,'storage_reserve':.5,'fixed_budget':60,'fixed_budget_is_assumption_not_eur_conversion':True,'AI_paid_by_customer':True,'tax_acquisition_development_excluded':True},'profiles':profiles,'five_user_teams':[calc(5*n,n,n) for n in [1,2,5,10,20,50,64,100,155]],'one_large_team':[calc(n,1,1) for n in [10,12,13,20,100]],'ai_sensitivity':[calc(5,1,1,a) for a in [0,1,3,5]],'support_30_min_team':calc(5,1,1)['contribution']-6*12.5,'separate_payments_team':calc(5,1,1)['contribution']-5*.5}
(O/'model.json').write_text(json.dumps(m,indent=2))
assert calc(5,1,1)['revenue']==55
assert calc(5,1,1)['contribution']==32.65
assert calc(10,2,2)['balance']==5.3
assert calc(13,1,1)['balance']>=0>calc(12,1,1)['balance']
print(json.dumps(m,indent=2))

```
