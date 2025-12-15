# Decisions

- `Detection` type was generated using `openapi-typescript` and provided OpenAPI spec, in reality that would be automated and full API client/`tanstack-query` queries would be generated to skip boilerplate.
- due to API seemingly not being able to return more that first 100 records decisions service was left as-is. With larger dataset and given set of constraints (server-side pagination, client-side filtering) subsequent pages would be fetched recursively until no results are returned to load full dataset into memory. Larger datasets yet would require changes to API.
- `shadcn` and `tailwind` for styling, to get decent looks with the time constraints.
- `tanstack-table` chosen to present data and implement client-side filtering.
- only a subset of fields is being presented and not everything is filterable, more on that below.

# Improvements given more time/real-world scenario

## Better data presentation

I've chosen a subset of data to be presented, focusing on fields that seemed most relevant. Given more time each row of the table would lead to a details view (completely separate or drawer-style on the side of the screen) presenting full data. In a real world scenario decision what to show in the table and what in the details view would be based on a user interviews or consultation with a domain expert, to make sure only the relevant data is presented and avoid noise. Perhaps certain combination of states could result in a given row being highlighted in some way, to aid in users' tasks.

## More comprehensive filtering and sorting

Given more time (or in a real-world app) I'd create an abstraction to reduce the duplicated code in existing filters and implement the rest of them. Most glaring omission now is IMO some kind of date filter (as per the JIRA ticket, analysts want to see detection from last X days), but given the timestamps are from a couple months ago anyway I felt implementing that wouldn't make sense, as it wouldn't be very useful. Sorting would also be added, along with multi-select kind of filter, though those (in a real-world scenario) would depend on the actual problem I'd be solving for users and whether they would actually need those. `tanstack-table` makes implementing features like that quite easy, so I feel like what has been built is a good basis.

## Better performance with large datasets

As mentioned, this has been built with the assumption that API is not able to return more than 100 records and that those records need to be filtered/sorted/etc. client-side. If API would return more than that, either client-side pagination or virtualisation would be employed to limit the amount of DOM elements being rendered. There is a limit to that though and at some point it would potentially be necessary to move filtering and sorting into server-side, along with pagination.