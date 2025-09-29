import React, { useEffect, useState } from 'react'
import Navs from './Navs'
import Cards from './Cards'
import { Container, Row, Col } from 'react-bootstrap'

function Home() {
  const [product, setproduct] = useState([])

  const datas = async () => {
    const response = await fetch("https://dummyjson.com/products")
    const val = await response.json()
    setproduct(val.products)
  }

  useEffect(() => {
    datas()
  }, [])

  return (
    <>
      <Navs />

      <Container className="mt-4">
        <Row>
          {product.map((a, index) => (
            <Col key={index} xs={12} sm={6} md={4} lg={3} className="mb-4">
              <Cards productd={a} />
            </Col>
          ))}
        </Row>
      </Container>
    </>
  )
}

export default Home
