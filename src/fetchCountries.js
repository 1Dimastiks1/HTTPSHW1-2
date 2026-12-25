const BASE_URL = "https://countries.dev/name";

const fetchCountries = (searchQuery) => {
    const encodedQuery = encodeURIComponent(searchQuery.trim());

    return fetch(`${BASE_URL}/${encodedQuery}`).then((response) => {
        if (!response.ok) {
            throw new Error("Country not found.");
        }

        return response.json();
    });
};

export default fetchCountries;