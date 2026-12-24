Rails.application.routes.draw do
  scope :api do
    resources :memberships, only: [:index] do
      patch :cancel, on: :member
    end

  end
end
