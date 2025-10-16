console.log('May node be with you')
const express = require('express')
const app = express()
const MongoClient = require('mongodb').MongoClient
const connectionString = 'mongodb+srv://devzay:starwars6@clusterx.nr0d7cj.mongodb.net/?retryWrites=true&w=majority&appName=ClusterX'

MongoClient.connect(connectionString)
	.then(client => {
		console.log('Connected to Databse')
		const db = client.db('star-wars-quotes')
		const quotesCollection = db.collection('quotes')
		//rendering the HTML
		app.set('view engine', 'ejs')
		app.use(express.static('public'))
		//allows servers to read JSON
		app.use(express.json())

		app.use(express.urlencoded({ extended: true }))
		app.get('/', (req, res) => {
			db.collection('quotes')
				.find()
				.toArray()
				.then(results => {

					res.render('index.ejs', { quotes: results })
				})
				.catch(err => console.log(err))
		})
		app.post('/quotes', (req, res) => {
			quotesCollection
				.insertOne(req.body)
				.then(result => {
					res.redirect('/')
			})
			.catch(err => console.log(err))
		})
		//Allows us to see values from fetch request
		app.put('/quotes', (req, res) => {
			quotesCollection.findOneAndUpdate(
				{name: 'Yoda'}, 
				{
					//changes Yoda's quote to Darth Vader's quote
					$set: {
						name: req.body.name,
						quote: req.body.quote
					}
				}, 
				{
					upsert: true
				}
			)
			.then(result => {
				console.log(result)
				res.json('Success')
			})
			.catch(err => {
				console.log(err)
			})
		})
		app.delete('/quotes', (req, res) => {
			quotesCollection.deleteOne(
				{name: req.body.name}
			)
			.then(result => {
				if (result.deletedCount === 0) {
        			return res.json('No quote to delete')
      			}
				res.json("Deleted Darth Vader's Quote")
			})
			.catch(err => console.log(err))
			

		})
		app.listen(3000, function (){
			console.log('listening on 3000')
		})
	})
.catch(err => console.log(err))
