if Rails.env.development? && Membership.none?
  Membership.create!(customer: "Aster", monthly_cents: 2900, period_end: "2027-03-15", cancelling: false)
  Membership.create!(customer: "Beacon", monthly_cents: 7900, period_end: "2027-03-15", cancelling: true)
  Membership.create!(customer: "Cedar", monthly_cents: 4900, period_end: "2027-03-14", cancelling: true)
  Membership.create!(customer: "Drift", monthly_cents: 2900, period_end: "2027-03-20", cancelling: true)
end
