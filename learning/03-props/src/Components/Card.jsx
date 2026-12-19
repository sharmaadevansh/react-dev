const Card = ({ image, name, role })=>{
    return (
        <div className="card">
            <img src={image} alt={name} />
            <h1>{name}</h1>
            <p>{role}</p>
            <button className="btn">View Profile</button>
        </div>
    )
}

export default Card;