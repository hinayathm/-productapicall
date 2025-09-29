import React, { useEffect, useState } from 'react'
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import { useParams } from 'react-router-dom';


function Details() {

           const [product,setproduct]=useState([])
        const Params=useParams()
        console.log(Params)
      
        const datas =  async() => {
          const response = await fetch("https://dummyjson.com/products")
          const val = await response.json()
            setproduct(val.products)
        }
        useEffect (()=>{
            datas()
        },[])
        console.log(product)

        const productdata= product.find(a => a.id == Params.id)

  return (
   <>
   {productdata?
    <Card style={{ width: '400px',marginLeft:'500px' }}>
      <Card.Img variant="top" src={productdata.thumbnail} />
      <Card.Body>
        <Card.Title>{productdata.title}</Card.Title>
        <Card.Text>
         {productdata.description}
        </Card.Text>
        <Card.Text>price : {productdata.price}
        </Card.Text>
      </Card.Body>
      <ListGroup className="list-group-flush">
        <ListGroup.Item> rating: {productdata.rating}</ListGroup.Item>
        <ListGroup.Item>Category : {productdata.category}</ListGroup.Item>
        <ListGroup.Item>stock : {productdata.stock}</ListGroup.Item>
      </ListGroup>
      <Card.Body>
        <Card.Link href="#">Card Link</Card.Link>
        <Card.Link href="#">Another Link</Card.Link>
      </Card.Body>
    </Card>
      
       : <h2 >error</h2>
      }
   </>
  )
}

export default Details