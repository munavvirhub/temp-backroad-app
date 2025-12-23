const Tour = (tour) => {
  return (
      <article className="tour-card">
        <div className="tour-img-container">
          <img src={tour.img} className="tour-img" alt="" />
          <p className="tour-date">{tour.tour_date}</p>
        </div>
        <div className="tour-info">
          <div className="tour-title">
            <h4>{tour.tour_name}</h4>
          </div>
          <p>{tour.tour_desc}</p>
          <div className="tour-footer">
            <p>
              <span>
                <i className="fas fa-map"></i>
              </span>{" "}
              {tour.location}
            </p>
            <p>{tour.duration} days</p>
            <p>from ${tour.price}</p>
          </div>
        </div>
      </article>
  );
}

export default Tour
