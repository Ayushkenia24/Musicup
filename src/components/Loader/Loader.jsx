import './Loader.scss';

export default function Loader({ rows = 8 }) {
  return (
    <div className="song-loader" aria-label="Loading songs">
      {Array.from({ length: rows }).map((_, index) => (
        <div className="song-loader__row" key={index}>
          <span className="song-loader__cover" />
          <span className="song-loader__text">
            <span />
            <span />
          </span>
          <span className="song-loader__time" />
        </div>
      ))}
    </div>
  );
}
