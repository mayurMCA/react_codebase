import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function Example4() {
  return (
     <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://t3.ftcdn.net/jpg/07/51/13/76/360_F_751137693_2VO23dD6dfXKnrp7KInWA8r4NjDcM9Qh.jpg" />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
  )
}

export default Example4