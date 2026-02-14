const pool = require('../config/db');

exports.createComponent = async (data) => {
  const { component_name, part_number, current_stock, monthly_required_quantity } = data;

  const query = `
    INSERT INTO components 
    (component_name, part_number, current_stock, monthly_required_quantity)
    VALUES ($1, $2, $3, $4)
    RETURNING *;
  `;

  const values = [component_name, part_number, current_stock, monthly_required_quantity];

  const result = await pool.query(query, values);
  return result.rows[0];
};

exports.getAllComponents = async () => {
  const result = await pool.query("SELECT * FROM components ORDER BY id DESC");
  return result.rows;
};
