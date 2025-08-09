import "./Home.css";
import PolygonCanvas from "../../components/PolygonCanvas/PolygonCanvas";

const Home = () => {
  return (
    <div>
      <div className="home-container" data-testid="home-container">
        <div className="home-content" data-testid="home-content">
          <h1>NOTRAFFIC</h1>
          <p>Fullstack Developer Assignment MAIEN :-) </p>
        </div>
      </div>
      <PolygonCanvas sides={6} radius={80} />
    </div>
  );
};

export default Home;
