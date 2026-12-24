class MembershipsController < ApplicationController
  def index
    render json: Membership.order(:id), methods: [:status]
  end

  def cancel
    membership = Membership.find(params[:id])
    membership.update!(cancelling: true)
    render json: membership
  end

end
