// const cds = require('@sap/cds');

// module.exports = cds.service.impl(function () {

//   const { Students } = this.entities;

//   this.on('getStudentCount', async (req) => {
//     const { collegeID } = req.data;

//     const result = await SELECT
//       .from(Students)
//       .where({ college_ID: collegeID });

//     return result.length;
//   });

// });


