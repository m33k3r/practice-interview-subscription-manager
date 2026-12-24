require_relative "../rails_helper"

RSpec.describe "Memberships", type: :request do
  let!(:record) { Membership.create!(customer: "Aster", monthly_cents: 2900, period_end: "2027-03-15", cancelling: false) }


  it "lists the saved membership" do
    get "/api/memberships"
    expect(response).to have_http_status(:ok)
    expect(response.parsed_body.first.fetch("id")).to eq(record.id)
  end

  it "records a cancellation" do
    patch "/api/memberships/#{record.id}/cancel"
    expect(record.reload.cancelling).to be(true)
  end
end
