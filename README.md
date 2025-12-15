# Decisions

* types generated using `openapi-typescript` as a one-off thing, not enough time to set up anything more complex
* due to API seemingly not being able to return more than first 100 records, decisions service has been deliberately left in it's current state, fetching 100 records in one go seems perfectly OK. Given the requirements (server-side pagination, client-side filtering) if use of pagination would be necessary, recursively fetching the whole data set page by page would probably be implemented (assuming no changes to API endpoint)
* `shadcn` and `tailwind` for styling, to get decent looks with the time constraints
* `tanstack-table` chosen to present data and implement client-side filtering

# Improvements

* API client (potentially even whole tanstack-query queries etc.) could be generated from API spec