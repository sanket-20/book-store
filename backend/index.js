import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import UserModel from "./model/usermodel.js"
import AdminModel from "./model/adminmodel.js"
import MessageModel from "./model/messagemodel.js"
import servicemodel from "./model/servicemodel.js"
import ordermodel from "./model/ordermodel.js"



const app = express()
app.use(express.json())
app.use(cors())

mongoose.connect("mongodb://localhost:27017/Transport");

app.get('/getUsers', (req, res) => {
	UserModel.find()
		.then(users => res.json(users))
		.catch(err => res.json(err))

})

app.get('/getUsers/:id', (req, res) => {
	const id = req.params.id;
	UserModel.findById({ _id: id })
		.then(users => res.json(users))
		.catch(err => res.json(err))
})

app.put('/updateUser/:id', (req, res) => {
	const id = req.params.id;
	UserModel.findByIdAndUpdate({ _id: id }, {
		name: req.body.name,
		username: req.body.username,
		email: req.body.email,
		password: req.body.password,
		confirmpassword: req.body.confirmpassword
	})
		.then(users => res.json(users))
		.catch(err => res.json(err))
})

app.delete('/deleteUser/:id', (req, res) => {
	const id = req.params.id;
	UserModel.findByIdAndDelete({ _id: id })
		.then(res => res.json(res))
		.catch(err => res.json(err))
})

app.post("/login", (req, res) => {
	const { email, password } = req.body;
	UserModel.findOne({ email: email })
		.then(user => {
			if (user) {
				if (user.password === password) {
					res.json("Success")
				} else {
					res.json("Password is incorrect")
				}
			} else {
				res.json("No record existed")
			}

		})
})


app.post('/user', (req, res) => {
	UserModel.create(req.body)
		.then(users => res.json(users))
		.catch(err => res.json(err))

});





app.get('/getUsers', (req, res) => {
	AdminModel.find()
		.then(admin => res.json(admin))
		.catch(err => res.json(err))

})

app.get('/getUsers/:id', (req, res) => {
	const id = req.params.id;
	AdminModel.findById({ _id: id })
		.then(admin => res.json(admin))
		.catch(err => res.json(err))
})

app.put('/updateUser/:id', (req, res) => {
	const id = req.params.id;
	AdminModel.findByIdAndUpdate({ _id: id }, {
		name: req.body.name,
		username: req.body.username,
		email: req.body.email,
		password: req.body.password,
		confirmpassword: req.body.confirmpassword
	})
		.then(admin => res.json(admin))
		.catch(err => res.json(err))
})

app.delete('/deleteUser/:id', (req, res) => {
	const id = req.params.id;
	AdminModel.findByIdAndDelete({ _id: id })
		.then(res => res.json(res))
		.catch(err => res.json(err))
})

app.post("/adminlogin", (req, res) => {
	const { email, password } = req.body;
	AdminModel.findOne({ email: email })
		.then(admin => {
			if (admin) {
				if (admin.password === password) {
					res.json("Success")
				} else {
					res.json("Password is incorrect")
				}
			} else {
				res.json("No record existed")
			}

		})
})

app.post('/user', (req, res) => {
	UserModel.create(req.body)
		.then(users => res.json(users))
		.catch(err => res.json(err))

});








app.get('/getMessage', (req, res) => {
	MessageModel.find()
		.then(message => res.json(message))
		.catch(err => res.json(err))

})

app.get('/getMessage/:id', (req, res) => {
	const id = req.params.id;
	MessageModel.findById({ _id: id })
		.then(message => res.json(message))
		.catch(err => res.json(err))
})

app.put('/updateMessage/:id', (req, res) => {
	const id = req.params.id;
	MessageModel.findByIdAndUpdate({ _id: id }, {
		name: req.body.name,
		email: req.body.email,
		message: req.body.message
	})
		.then(message => res.json(message))
		.catch(err => res.json(err))
})

app.delete('/deleteMessage/:id', (req, res) => {
	const id = req.params.id;
	MessageModel.findByIdAndDelete({ _id: id })
		.then(res => res.json(res))
		.catch(err => res.json(err))
})




app.post('/message', (req, res) => {
	MessageModel.create(req.body)
		.then(message => res.json(message))
		.catch(err => res.json(err))

});







app.get('/getServices', (req, res) => {
	servicemodel.find()
		.then(services => res.json(services))
		.catch(err => res.json(err))

})

app.get('/getServices/:id', (req, res) => {
	const id = req.params.id;
	servicemodel.findById({ _id: id })
		.then(services => res.json(services))
		.catch(err => res.json(err))
})

app.put('/updateService/:id', (req, res) => {
	const id = req.params.id;
	servicemodel.findByIdAndUpdate({ _id: id }, {
		book_id: req.body.book_id,
		book_name: req.body.book_name,
		price: req.body.price,
		address: req.body.address
	})
		.then(services => res.json(services))
		.catch(err => res.json(err))
})

app.delete('/deleteService/:id', (req, res) => {
	const id = req.params.id;
	servicemodel.findByIdAndDelete({ _id: id })
		.then(res => res.json(res))
		.catch(err => res.json(err))
})



app.post('/service', (req, res) => {
	servicemodel.create(req.body)
		.then(services => res.json(services))
		.catch(err => res.json(err))

});






// order


app.get('/getOrders/:id', (req, res) => {
	const id = req.params.id;
	servicemodel.findById({ _id: id })
		.then(services => res.json(services))
		.catch(err => res.json(err))
})

app.put('/orderService/:id', (req, res) => {
	const id = req.params.id;
	servicemodel.findByIdAndUpdate({ _id: id }, {
		badminton_id: req.body.badminton_id,
		course: req.body.course,
		duration: req.body.duration,
		course_price: req.body.passwcourse_priceord,
		address: req.body.address
	})
		.then(services => res.json(services))
		.catch(err => res.json(err))
})






app.get('/getorder', (req, res) => {
	ordermodel.find()
		.then(orders => res.json(orders))
		.catch(err => res.json(err))
})

app.get('/getOrders/:id', (req, res) => {
	const id = req.params.id;
	ordermodel.findById({ _id: id })
		.then(orders => res.json(orders))
		.catch(err => res.json(err))
})








app.post('/order', (req, res) => {
	ordermodel.create(req.body)
		.then(orders => res.json(orders))
		.catch(err => res.json(err))

})



app.get('/getOrders', (req, res) => {
	ordermodel.find()
		.then(orders => res.json(orders))
		.catch(err => res.json(err))
})


app.delete('/deleteOrder/:id', (req, res) => {
	const id = req.params.id;
	ordermodel.findOneAndDelete({ _id: id })
		.then(res => res.json(res))
		.catch(err => res.json(err))
})




app.listen(8000, () => {
	console.log("server is running")
})