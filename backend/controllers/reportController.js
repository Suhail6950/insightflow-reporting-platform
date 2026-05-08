const db = require('../config/db');

exports.getReports = (req, res) => {

  const sql = 'SELECT * FROM reports';

  db.query(sql, (err, result) => {

    if (err) {
      console.log(err);

      return res.status(500).json({
        message: 'Database Error',
      });
    }

    res.json(result);

  });
};

exports.createReport = (req, res) => {

  const {
    title,
    description,
    created_by,
  } = req.body;

  const sql =
    'INSERT INTO reports(title, description, created_by) VALUES (?, ?, ?)';

  db.query(
    sql,
    [title, description, created_by],
    (err, result) => {

      if (err) {
        console.log(err);

        return res.status(500).json({
          message: 'Database Error',
        });
      }

      res.json({
        message: 'Report Created Successfully',
      });

    }
  );
};

exports.deleteReport = (req, res) => {

  const { id } = req.params;

  const sql = 'DELETE FROM reports WHERE id = ?';

  db.query(sql, [id], (err, result) => {

    if (err) {
      console.log(err);

      return res.status(500).json({
        message: 'Database Error',
      });
    }

    res.json({
      message: 'Report Deleted',
    });

  });
};