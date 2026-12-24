class Membership < ApplicationRecord
  BILLING_DATE = Date.new(2027, 3, 15)

  def status
    return "Active" unless cancelling?
    return "Expired" if Date.iso8601(period_end) <= BILLING_DATE

    "Ending"
  end
end
