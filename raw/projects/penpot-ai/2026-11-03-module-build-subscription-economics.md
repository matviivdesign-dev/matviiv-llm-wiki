# module.build subscription economics — 2026-11-03

User: «розрахуй економіку підписок». Context: previous question about covering the existing server; earlier 2 payers covered server+off-host backup only, not all product costs. This request authorizes an economic calculation, not billing implementation, purchase, tariff activation, or deployment.

## Inputs and verified sources

- Earlier same-day live server evidence: raw/projects/penpot-ai/2026-11-03-module-build-server-economics.md, production06b5cec,2vCPU/4GB/80GB,58GB available,30 local full copies. Reused the dated measurement; no new SSH probe in this turn.
- Public infrastructure reference19.99 EUR including IPv4 +3.20 EUR for optional off-host1TB =23.19 EUR before VAT. Actual invoice and remote backup remain unconfirmed/not enabled by this work. References https://www.hetzner.com/cloud/regular-performance/ and https://www.hetzner.com/storage/storage-box/bx11/ were checked earlier today.
- https://www.paddle.com/pricing checked2026-11-03: public standard5%+50 cents/checkout, no monthly base fee, with sales-tax handling. Model uses5%+0.50 EUR as an explicit rounded planning assumption, NOT a quoted EUR fee. Fixed USD fee conversion, FX/payout terms and actual tax-bearing charge base must be validated when choosing a provider. Under$10 price points require discussing bespoke pricing;9EUR comparison is illustrative, not a Paddle quote.
- https://docs.lemonsqueezy.com/help/getting-started/fees checked2026-11-03: base5%+$0.50 with possible +1.5%international,+1.5%PayPal,+0.5%subscription,1%non-US bank payout; fee calculated on total order value including sales tax. Do not copy a bare5%+.50 assumption as a guaranteed Lemon Squeezy payout.
- https://paper.design/pricing checked2026-11-03: advertised Pro$20 monthly/$16 yearly-billed per editor, free plan/collaboration. USD is not EUR; this is a comparable published offer, not evidence that users will pay our proposed EUR prices.
- pen.dev search returned inconsistent pricing snippets vs previous dated assessment. Not used to price this model; no claim of free/paid current plan made.

## Explicit assumptions (not measured costs)

All tier prices and model balances in EUR, prices before customer sales tax. Main table assumes payment fee applied to that model price; tax-on-fee-base/FX variation is outside it. Net personal/corporate profit taxes are excluded. Fixed operating budget50 EUR/month:23.19 illustrative hosting+remote storage,26.81 unallocated buffer for domain/email/monitoring/other overhead. This budget is not a confirmed recurring bill and is not an unlimited-scale hosting guarantee.

Per paid seat/month:5%+0.50payment,2%gross-price reserve for refunds/collection shortfalls,2.50support (=5minutes at30EUR/hour),0.50storage/traffic-growth reserve. The2% reserve is not measured churn or a guaranteed chargeback fee allowance. The0.50reserve is not a product storage entitlement or current measured user cost. No free-user cohort, agency sales cost, initial onboarding, development payroll or marketing acquisition is included in base balances. Reassess with actual usage. Operator support opportunity cost is deducted even if the founder does it unpaid; it is distinct from the target surplus after these modeled costs.

AI scenarios use0/10/20/40EUR operator cost per seat/month, NOT token counts or a vendor price estimate. BYO AI incurs0operator provider spend only when the end user truly pays their own provider. Local Blender does not consume this server's GPU, but results consume storage. Any included AI budget requires metering and a genuine provider-cost ceiling; credits must map to measured model/tool/image cost. No uncapped AI or quotas implemented here.

Base contribution c(P,A)=P*(1-.05-.02)-.50-2.50-.50-A=.93P-3.50-A.
Monthly operating balance B=N*c-50, before acquisition, development, business/owner taxes.
Operational break-even=ceil(50/c), only if c>0. To leave an additional2000/5000EUR before tax, ceil((50+target)/c).
Revenue=N*P. Paid seats are neither distinct businesses nor simultaneous sessions.

Annual invoices modeled at10monthly prices (16.67% discount); fee charged once, monthly equivalent contribution=(annual*.93-.50)/12-3-A. Annual prepayment is not one month's revenue/profit; twelve months of support/AI obligations remain.

Acquisition sensitivity: CAC50EUR and constant monthly churn3/5/10% are hypothetical. At29EUR BYO, contribution payback CAC/c≈2.13months; steady-state replacement cost=N*churn*CAC. Simple contribution LTV≈c/churn ignores discounting, cohorts, expansion and changing costs; not a forecast or business valuation. Original acquisition of100users atCAC50 is5000EUR, separately from ongoing replacements. Cohort refund reserve and subscription churn are distinct.

VAT sensitivity: if advertised19/29/49EUR already include a hypothetical20%VAT, sales revenue isP/1.2; model subtracts5%gross+.50payment,2%gross reserve and3variable allowance. This20% is an example only, not a claim about the seller's jurisdiction or legal tax status. Fees on VAT added above a net price can also reduce the main modeled balances.

## Calculated outputs

```json
{
  "assumptions": {
    "currency": "EUR",
    "prices_exclude_sales_tax": true,
    "fixed_budget": 50,
    "public_server_plus_remote_backup": 23.19,
    "unallocated_fixed_budget": 26.81,
    "payment_pct": 0.05,
    "payment_flat_eur": 0.5,
    "refund_reserve_pct": 0.02,
    "support_minutes_per_user": 5,
    "support_hourly_eur": 30,
    "storage_reserve_per_user": 0.5,
    "fee_is_model_not_provider_quote": true,
    "corporate_personal_tax_and_development_excluded": true
  },
  "monthly": [
    {
      "price": 9,
      "payment_fee": 0.95,
      "refund_reserve": 0.18,
      "support_storage": 3,
      "contribution": 4.87,
      "contribution_pct": 54.111111111111114,
      "break_even": 11,
      "for_owner_2000": 421,
      "for_owner_5000": 1037,
      "balances": {
        "10": -1.3,
        "25": 71.75,
        "50": 193.5,
        "100": 437.0,
        "250": 1167.5,
        "500": 2385.0
      }
    },
    {
      "price": 19,
      "payment_fee": 1.45,
      "refund_reserve": 0.38,
      "support_storage": 3,
      "contribution": 14.17,
      "contribution_pct": 74.57894736842105,
      "break_even": 4,
      "for_owner_2000": 145,
      "for_owner_5000": 357,
      "balances": {
        "10": 91.7,
        "25": 304.25,
        "50": 658.5,
        "100": 1367.0,
        "250": 3492.5,
        "500": 7035.0
      }
    },
    {
      "price": 29,
      "payment_fee": 1.95,
      "refund_reserve": 0.58,
      "support_storage": 3,
      "contribution": 23.47,
      "contribution_pct": 80.93103448275862,
      "break_even": 3,
      "for_owner_2000": 88,
      "for_owner_5000": 216,
      "balances": {
        "10": 184.7,
        "25": 536.75,
        "50": 1123.5,
        "100": 2297.0,
        "250": 5817.5,
        "500": 11685.0
      }
    },
    {
      "price": 49,
      "payment_fee": 2.95,
      "refund_reserve": 0.98,
      "support_storage": 3,
      "contribution": 42.07,
      "contribution_pct": 85.85714285714286,
      "break_even": 2,
      "for_owner_2000": 49,
      "for_owner_5000": 121,
      "balances": {
        "10": 370.7,
        "25": 1001.75,
        "50": 2053.5,
        "100": 4157.0,
        "250": 10467.5,
        "500": 20985.0
      }
    }
  ],
  "ai": [
    {
      "price": 19,
      "ai": 0,
      "contribution": 14.17,
      "break_even": 4,
      "for_owner_2000": 145,
      "balance_100": 1367.0
    },
    {
      "price": 19,
      "ai": 10,
      "contribution": 4.17,
      "break_even": 12,
      "for_owner_2000": 492,
      "balance_100": 367.0
    },
    {
      "price": 19,
      "ai": 20,
      "contribution": -5.83,
      "break_even": null,
      "for_owner_2000": null,
      "balance_100": -633.0
    },
    {
      "price": 29,
      "ai": 0,
      "contribution": 23.47,
      "break_even": 3,
      "for_owner_2000": 88,
      "balance_100": 2297.0
    },
    {
      "price": 29,
      "ai": 10,
      "contribution": 13.47,
      "break_even": 4,
      "for_owner_2000": 153,
      "balance_100": 1297.0
    },
    {
      "price": 29,
      "ai": 20,
      "contribution": 3.47,
      "break_even": 15,
      "for_owner_2000": 591,
      "balance_100": 297.0
    },
    {
      "price": 49,
      "ai": 10,
      "contribution": 32.07,
      "break_even": 2,
      "for_owner_2000": 64,
      "balance_100": 3157.0
    },
    {
      "price": 49,
      "ai": 20,
      "contribution": 22.07,
      "break_even": 3,
      "for_owner_2000": 93,
      "balance_100": 2157.0
    },
    {
      "price": 49,
      "ai": 40,
      "contribution": 2.07,
      "break_even": 25,
      "for_owner_2000": 991,
      "balance_100": 157.0
    }
  ],
  "annual": [
    {
      "monthly_price": 19,
      "annual_invoice": 190.0,
      "effective_monthly": 15.833333333333334,
      "ai": 0,
      "contribution_month": 11.683333333333334,
      "for_owner_2000": 176
    },
    {
      "monthly_price": 29,
      "annual_invoice": 290.0,
      "effective_monthly": 24.166666666666668,
      "ai": 0,
      "contribution_month": 19.433333333333334,
      "for_owner_2000": 106
    },
    {
      "monthly_price": 49,
      "annual_invoice": 490.0,
      "effective_monthly": 40.833333333333336,
      "ai": 10,
      "contribution_month": 24.933333333333334,
      "for_owner_2000": 83
    }
  ],
  "churn": [
    {
      "monthly_churn": 0.03,
      "approx_contribution_ltv": 782.3333333333334,
      "cac": 50.0,
      "ltv_cac": 15.646666666666667,
      "cac_payback_months": 2.130379207498935,
      "replacements_at_100": 3.0,
      "replacement_spend_at_100": 150.0,
      "balance_100_after_replacement": 2147.0
    },
    {
      "monthly_churn": 0.05,
      "approx_contribution_ltv": 469.4,
      "cac": 50.0,
      "ltv_cac": 9.388,
      "cac_payback_months": 2.130379207498935,
      "replacements_at_100": 5.0,
      "replacement_spend_at_100": 250.0,
      "balance_100_after_replacement": 2047.0
    },
    {
      "monthly_churn": 0.1,
      "approx_contribution_ltv": 234.7,
      "cac": 50.0,
      "ltv_cac": 4.694,
      "cac_payback_months": 2.130379207498935,
      "replacements_at_100": 10.0,
      "replacement_spend_at_100": 500.0,
      "balance_100_after_replacement": 1797.0
    }
  ],
  "vat_sensitivity": [
    {
      "gross_price": 19,
      "hypothetical_vat": 0.2,
      "net_sales": 15.833333333333334,
      "contribution": 11.003333333333334
    },
    {
      "gross_price": 29,
      "hypothetical_vat": 0.2,
      "net_sales": 24.166666666666668,
      "contribution": 18.636666666666667
    },
    {
      "gross_price": 49,
      "hypothetical_vat": 0.2,
      "net_sales": 40.833333333333336,
      "contribution": 33.903333333333336
    }
  ]
}
```

Primary proposal scenarios (not activated tariffs):19EUR BYO founder/pilot;29EUR BYO standard;49EUR with operator AI cost capped10EUR/month. 9EUR shows thin contribution and is not recommended as default paid plan. No feature gating or promised storage sizes invented. Recommended first experiment: one29EUR BYO plan, optionally19EUR for a bounded pilot; only introduce49EUR AI-included after actual metering and vendor-cost testing. Actual demand/value and licensing/provider distribution obligations remain separate from arithmetic.

At10/50/100/250 paid seats respectively, operating balances are91.70/658.50/1367/3492.50 for19BYO;184.70/1123.50/2297/5817.50 for29BYO;270.70/1553.50/3157/7967.50 for49withAI10.
With29BYO,100seats and5%monthly churn/CAC50, ongoing replacement acquisition250EUR reduces2297 to2047. Initial growth acquisition/development/taxes still excluded.
If support averages30minutes rather than5, support per seat rises from2.50 to15EUR and29BYO balance at100 falls from2297 to1047. If fixed operating budget rises50→200, each balance falls150, without assuming unchanged performance capacity. At250seats5min support means20.83hours/month; at1000 means83.33hours. No same-server capacity promise for these seat counts.

Current backup/disk limitation remains from previous answer. Monetary0.50/seat reserve does not create space or implement off-host backup. Earlier2-payer answer was infrastructure-only; comprehensive operating break-even with these new allowances is4seats at19,3at29,2at49/AI10. Target2000EUR before tax:145/88/64 respectively; target5000:357/216/158. For49AI10, the last target isceil(5050/32.07)=158.

## Local artifacts and reproducibility

output/module-build-subscriptions-2026-11-03/model.json, monthly.csv, calculate.py. No pricing, checkout, server or billing changes. Local wiki commit only. Read CLI query results and existing server/commercial answers before synthesis. No new cross-project decision; actual invoice and preferred AI payment model remain for wiki/waiting.md if unanswered.

```python
from decimal import Decimal as D, ROUND_CEILING
from pathlib import Path
import json,csv
OUT=Path(__file__).parent
FIXED=D('50'); FEE=D('.05'); FLAT=D('.50'); REFUNDS=D('.02'); SUPPORT=D('2.5'); STORAGE=D('.5')
def contribution(price,ai=0):
 p=D(str(price));return p*(1-FEE-REFUNDS)-FLAT-SUPPORT-STORAGE-D(str(ai))
def clients(target,c):return int((D(str(target))/c).to_integral_value(rounding=ROUND_CEILING)) if c>0 else None
rows=[]
for p in [9,19,29,49]:
 c=contribution(p)
 rows.append(dict(price=p,payment_fee=float(D(p)*FEE+FLAT),refund_reserve=float(D(p)*REFUNDS),support_storage=3,contribution=float(c),contribution_pct=float(c/D(p)*100),break_even=clients(FIXED,c),for_owner_2000=clients(FIXED+2000,c),for_owner_5000=clients(FIXED+5000,c),balances={str(n):float(c*n-FIXED) for n in [10,25,50,100,250,500]}))
ai=[]
for p,a in [(19,0),(19,10),(19,20),(29,0),(29,10),(29,20),(49,10),(49,20),(49,40)]:
 c=contribution(p,a);ai.append(dict(price=p,ai=a,contribution=float(c),break_even=clients(FIXED,c),for_owner_2000=clients(FIXED+2000,c),balance_100=float(c*100-FIXED)))
annual=[]
for p,a in [(19,0),(29,0),(49,10)]:
 invoice=D(p)*10; c=(invoice*(1-FEE-REFUNDS)-FLAT)/12-SUPPORT-STORAGE-D(a)
 annual.append(dict(monthly_price=p,annual_invoice=float(invoice),effective_monthly=float(invoice/12),ai=a,contribution_month=float(c),for_owner_2000=clients(FIXED+2000,c)))
c=contribution(29);cac=D(50)
churn=[dict(monthly_churn=float(k),approx_contribution_ltv=float(c/k),cac=float(cac),ltv_cac=float(c/k/cac),cac_payback_months=float(cac/c),replacements_at_100=float(100*k),replacement_spend_at_100=float(100*k*cac),balance_100_after_replacement=float(100*c-FIXED-100*k*cac)) for k in [D('.03'),D('.05'),D('.10')]]
vat=[dict(gross_price=p,hypothetical_vat=.20,net_sales=float(D(p)/D('1.2')),contribution=float(D(p)/D('1.2')-D(p)*FEE-FLAT-D(p)*REFUNDS-SUPPORT-STORAGE)) for p in [19,29,49]]
out=dict(assumptions=dict(currency='EUR',prices_exclude_sales_tax=True,fixed_budget=50,public_server_plus_remote_backup=23.19,unallocated_fixed_budget=26.81,payment_pct=.05,payment_flat_eur=.5,refund_reserve_pct=.02,support_minutes_per_user=5,support_hourly_eur=30,storage_reserve_per_user=.5,fee_is_model_not_provider_quote=True,corporate_personal_tax_and_development_excluded=True),monthly=rows,ai=ai,annual=annual,churn=churn,vat_sensitivity=vat)
(OUT/'model.json').write_text(json.dumps(out,indent=2))
with (OUT/'monthly.csv').open('w') as f:
 w=csv.writer(f);w.writerow(['price_eur','payers','gross_mrr_eur','contribution_per_user_eur','operating_balance_before_tax_acquisition_development_eur'])
 for r in rows:
  for n,v in r['balances'].items():w.writerow([r['price'],n,int(n)*r['price'],r['contribution'],v])
assert contribution(29)==D('23.47')
assert rows[2]['balances']['100']==2297
assert contribution(19,20)<0
assert annual[1]['contribution_month']<float(contribution(29))
print(json.dumps(out,indent=2))

```
