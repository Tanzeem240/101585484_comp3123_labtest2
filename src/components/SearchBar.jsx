import { useEffect, useMemo, useState } from 'react';
import { Subject } from 'rxjs';
import { map, filter, distinctUntilChanged } from 'rxjs/operators';

const QUICK_CITIES = ['Toronto', 'Mumbai', 'London', 'Dubai', 'Tokyo', 'New York'];

function SearchBar({ onSearch }) {
  const [text, setText] = useState('');

  // One Subject for the life of the component
  const search$ = useMemo(() => new Subject(), []);

  useEffect(() => {
    const subscription = search$
      .pipe(
        map((value) => value.trim()),
        filter((value) => value.length > 0),
        distinctUntilChanged()
      )
      .subscribe((city) => onSearch(city));

    return () => subscription.unsubscribe(); // cleanup on unmount
  }, [search$, onSearch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    search$.next(text);
  };

  return (
    <>
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search a city (e.g. Toronto)"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <div className="quick-cities">
        {QUICK_CITIES.map((city) => (
          <button key={city} type="button" onClick={() => search$.next(city)}>
            {city}
          </button>
        ))}
      </div>
    </>
  );
}

export default SearchBar;