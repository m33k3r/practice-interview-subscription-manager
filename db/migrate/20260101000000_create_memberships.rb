class CreateMemberships < ActiveRecord::Migration[8.1]
  def change
    create_table :memberships do |t|
      t.string :customer, null: false
      t.integer :monthly_cents, null: false
      t.string :period_end, null: false
      t.boolean :cancelling, null: false
      t.timestamps
    end

  end
end
