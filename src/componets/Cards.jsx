import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';
import { Link, useParams } from 'react-router-dom'
import Card from 'react-bootstrap/Card';



 
        
function Cards({productd}) {
    console.log(productd,"frrrrrrrrrrrrr");
    
  return (
   <>
     <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={productd.thumbnail} />
      <Card.Body>
        <Card.Title>{productd.title}</Card.Title>
        <Card.Text>
          {productd.description}
        </Card.Text>
        <Link to={`/Details/${productd.id}`}>
        <Button variant="primary">datails</Button>
        </Link>
        
      </Card.Body>
    </Card>
   </>
  )
}

export default Cards