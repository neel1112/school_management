const cds = require('@sap/cds');
const express = require('express');

cds.on('bootstrap', app => {
  app.use(express.json());

  const router = express.Router();



  // post
  router.post('/books', async (req, res) => {
    const { title, author, publishedYear } = req.body;

    try {
      const db = await cds.connect.to('db');  //connect to db --> packge.json 

      await db.run(
        INSERT.into('college.db.Books').entries({ title, author, publishedYear })
      );

      res.status(201).json({ message: 'Book created successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });



   //get
  router.get('/books', async (req, res) => {
    try {
      const db = await cds.connect.to('db');

      const data = await db.run(
        SELECT.from('college.db.Books')
      );

      res.json(data);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });




 //get by id
  router.get('/books/:id', async (req, res) => {
    try {
      const db = await cds.connect.to('db');

      const data = await db.run(
        SELECT.one.from('college.db.Books').where({ ID: req.params.id })
      );

      res.json(data);                                                     //http://localhost:4004/api/books/2
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });


  //get by name
  router.get('/books/name/:name', async (req, res) => {
    try {
      const db = await cds.connect.to('db');

      const data = await db.run(
        SELECT.from('college.db.Books').where({ title: req.params.name })                 // http://localhost:4004/api/books/name/?
      );

      res.json(data);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  //get books by year and after
  router.get('/books/year/:year', async (req, res) => {
    try {
      const db = await cds.connect.to('db');
      const year = parseInt(req.params.year);

      if (isNaN(year)) {
        return res.status(400).json({ error: 'Invalid year parameter' });
      }                                                                                       //http://localhost:54788/api/books/year/1020

      const data = await db.run(
        SELECT.from('college.db.Books').where(`publishedYear >= ${year}`)
      );

      res.json(data);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });



  //update
  router.put('/books/:id', async (req, res) => {
    const { title, author, publishedYear } = req.body;

    try {
      const db = await cds.connect.to('db');

      await db.run(
        UPDATE('college.db.Books').set({ title, author, publishedYear }).where({ ID: req.params.id })
      );

      res.json({ message: 'Book updated successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });


  //delete
  router.delete('/books/:id', async (req, res) => {
    try {
      const db = await cds.connect.to('db');

      await db.run(DELETE.from('college.db.Books').where({ ID: req.params.id }));

      res.json({ message: 'Book deleted successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  app.use('/api', router);
});

module.exports = cds.server;


