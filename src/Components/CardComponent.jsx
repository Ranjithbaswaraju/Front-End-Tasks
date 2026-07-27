import Card from 'react-bootstrap/Card';

function CardComponent({name,address,age,avatar}) {
  return (
    <Card style={{ width: '200px', border:'2px solid red' ,textAlign:'center' }}>
      <Card.Img src={avatar}/>
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
            {address}
        </Card.Text>
        <Card.Text>{age}</Card.Text>
      </Card.Body>
    </Card>
  );
}

export default CardComponent;