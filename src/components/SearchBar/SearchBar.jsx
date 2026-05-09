import { Form } from 'react-bootstrap';
import { FiSearch, FiX } from 'react-icons/fi';
import './SearchBar.scss';

export default function SearchBar({ value, onChange }) {
  return (
    <Form className="search-bar" role="search" onSubmit={(event) => event.preventDefault()}>
      <FiSearch className="search-bar__icon" aria-hidden="true" />
      <Form.Control
        aria-label="Search songs by title"
        value={value}
        type="search"
        placeholder="Search Song, Artist"
        onChange={(event) => onChange(event.target.value)}
      />
      {value && (
        <button className="search-bar__clear" type="button" aria-label="Clear search" onClick={() => onChange('')}>
          <FiX />
        </button>
      )}
    </Form>
  );
}
