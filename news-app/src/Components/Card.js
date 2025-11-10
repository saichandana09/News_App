import React from 'react';


const Card = (props) => {
  const data = props.data;

  if (!data || !Array.isArray(data)) {
    return <div>No articles to show.</div>;
  }

  return (
    <div className="cardContainer">
      {data.map((curItem, index) => {
        return (
          <div className="Card" key={index}>
            <img src={curItem.urlToImage} alt={curItem.title || ""} />
            <div className="content">
              <a className="title" href={curItem.url || "#"} target="_blank" rel="noopener noreferrer">
                {curItem.title}
              </a>
              <p>{curItem.description}</p>
              <button onClick={() => window.open(curItem.url || "#", "_blank", "noopener,noreferrer")}>Read More</button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Card;
