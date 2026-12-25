const { BASE_PATH, STUDENT } = require('../config');

function getInfo(req, res) {
  res.status(200).json({
    data: {
      fullName: STUDENT.fullName,
      group: STUDENT.group,
      variant: STUDENT.variant,
      resource: STUDENT.resource,
      endpoints: [
        'GET /',
        `GET ${BASE_PATH}`,
        `GET ${BASE_PATH}/:id`,
        `POST ${BASE_PATH}`,
        `PUT ${BASE_PATH}/:id`,
        `PATCH ${BASE_PATH}/:id`,
        `DELETE ${BASE_PATH}/:id`,
      ],
    },
  });
}

module.exports = { getInfo };
