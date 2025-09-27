import express from "express"
import cors from "cors"

import { executeQuery  } from "./db.js"

console.log( await executeQuery( "CREATE DATABASE aaa" ) );


const server = express()
server.use( cors() )
server.use( express.json() )

server.get( "/categories", ( _, res ) => {

	res.send( [
		{
			id: 1,
			name: "Electronics"
		}
	] )
} )

server.get( "/products/:cid", ( _, res ) => {

	res.send( [
		{
			id: 1,
			name: "iPhone 15 Pro",
			price: 1299,
			img_url: "/image/no_image.png"
		}
	] )
} )

server.listen( 4000, () => console.info( ":4000" ) )

