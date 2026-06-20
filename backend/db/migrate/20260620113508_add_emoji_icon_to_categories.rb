class AddEmojiIconToCategories < ActiveRecord::Migration[7.2]
  def change
    add_column :categories, :emoji_icon, :string, null: true
  end
end
