 FlyToday API Tests

 Feature: Flight Search and Ticket Availability

As a user
I want to search for flights and check ticket availability
So that I can book flights only if seats are available

### Scenario Outline: Search flights and validate results
- Send flight search request with origin and destination
- Check response status 200
- Check response time < 4000 ms
- Validate priced itineraries exist
- Validate at least one origin-destination option exists
- Validate at least one flight segment exists
- Check seatsRemaining > 0


    Examples:
    origin:THR
    destinationLocationCode:
    dxb
    njf
    ank
    ayt
    ist