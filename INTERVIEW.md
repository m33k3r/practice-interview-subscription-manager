# Reconcile access and billing

Finance reports a drop in displayed value as soon as a customer schedules cancellation. Support says some memberships expire a day early. Use the fixed March 15, 2027 snapshot.

- Renewing plans are Active. A cancelling plan is Ending through its entire period_end date, then Expired the following day.
- Current access value is the sum of monthly prices for Active and Ending plans. Show $137.00 for the initial snapshot.
- Scheduling cancellation should update status without reducing current access value before expiry.
- Test yesterday, today and tomorrow, plus mixed-plan totals. Keep the fixed clock and existing status strings.

## Timebox

Allow 60 minutes after setup. Spend about 10 minutes exploring, 35 implementing,
10 testing and 5 walking through your changes. Add focused automated coverage,
demonstrate the user flow and explain one tradeoff or remaining risk.
Keep unrelated functionality intact. No deployment or authentication work is needed.
