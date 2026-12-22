

# **Business Requirements Document(BRD)** 

## ***TravelMate: Hotel Search and Filtering***

## *December 2026*

## *Version 0.2*

## 

1. # **Document Revisions**

| Date        | Version Number | Document Changes                                   |
| ----------- | -------------- | -------------------------------------------------- |
| 05 Dec 2026 | 0.1            | Initial Draft                                      |
| 09 Dec 2026 | 0.2            | Revised requirements and added stakeholder need`s` |
|             |                |                                                    |

2. # **Approvals**

| Role     | Name           | Title         | Signature | Date |
| -------- | -------------- | ------------- | --------- | ---- |
| Approver | Yurii Dorotiak | Product Owner |           |      |
| Approver | Vlad Izotov    | Product Owner |           |      |
|          |                |               |           |      |

3. # **Introduction**

   1. ## **Project Summary**

      1. ### **Objectives**

   

1. **Business goal:** increase the number of hotel searches that end in a booking, to grow TravelMate's revenue.  
2. **Project goal:** help travelers find, compare and choose a suitable hotel faster, using search, filters and clear hotel information.  
3. **Success criteria** (measured in the search report, FR-R-002):

| Metric                                                                                      | Target                         | Timeframe                    |
| :------------------------------------------------------------------------------------------ | :----------------------------- | :--------------------------- |
| Search-to-booking conversion rate: share of search sessions that end in a completed booking | \+15% compared to the baseline | Within 6 months after launch |
| Time to booking: average time from the first search to the start of a booking               | −25% compared to the baseline  | Within 6 months after launch |
| Searches with no results: share of all searches that return no hotels                       | Below 5%                       | From 3 months after launch   |

  The baseline for metrics 1 and 2 is measured during the 3 months before launch.

2. ### **Background**

       Currently, travelers can search for hotels on the TravelMate website. However, a user survey showed that travelers want to describe their trip more precisely, narrow down results faster and compare hotels, including the full price, without opening each one.

The business also needs more control over the search: it wants to show the most valuable hotels first, encourage bookings with marketing tags, keep availability up to date in real time, see where hotels are missing, and support international users.

The new search and filtering feature will help travelers find a suitable hotel faster and with less effort.

This will increase the number of searches that end in a booking and give the business more control over which offers travelers see.

1. #### ***Business Drivers***

*Financial*

1. **More bookings.** If the search is hard to use, travelers cannot find a suitable hotel quickly and leave the site. An easier search turns more visits into bookings.  
2. **Price transparency.** Travelers want to know the real cost of their stay early. When the price is clear from the start, fewer users drop out at checkout because of unexpected costs.  
3. **Promotion of high-value hotels.** Showing hotels with higher margin or partner agreements first, and highlighting attractive offers, increases revenue from each booking.

*Operational*

1. **Faster decisions.** Travelers expect fast results and want the key information for comparison immediately. Less time and fewer steps to a decision mean a shorter path to booking.  
2. **Ready for growth.** As TravelMate adds more hotels and cities, finding the right option without effective search becomes harder. The solution must stay easy to use as the catalogue grows.  
3. **Accurate availability.** Rooms already booked on other sites must not be offered to travelers. Real-time synchronisation with partners prevents overbooking, complaints and cancelled bookings, and keeps partners' trust.

*Market*

1. **Meeting market expectations.** Travelers consider convenient hotel search a standard, and competitors already provide it. Without it, users are likely to book elsewhere.  
2. **Better understanding of customers.** Search behavior shows which destinations, dates, budgets and services customers look for. The business can use these insights to improve its hotel offer and marketing  
3. **Growth in the new markets.** Support for several currencies and languages makes TravelMate convenient for international travelers and helps the business enter new markets

   

 


2. ## **Project Scope**

The project includes the development of a hotel search system on the TravelMate website:

Any new features outside this list need a separate request and approval from the project stakeholders.

1. ### **In Scope Functionality**

**Search form:**

* destination field with autocomplete (city, region, hotel name);  
* calendar for check-in and check-out dates that clearly shows weekends;  
* number of adults, children and children's ages.

  **Filters:**

* price per night (slider);  
* review score (for example, 8+);  
* free cancellation;  
* amenities: Wi-Fi, parking, breakfast.

  **Search results list:**

* default "Recommended" order based on business rules (hotel margin and partner agreements), not on the user's personal history;  
* sorting of results (recommended, price, review score, distance);  
* hotel card with total price for the whole stay, main room photo, review score and distance to the city centre or a chosen point;  
* marketing tags on hotel cards (for example, "Only 1 room left", "Best price"), based on real partner data;  
* real-time availability status: hotels with no rooms left are shown as "No rooms available" or removed from results.

**Map view:** switch between the list and a map with hotel locations.

**Currencies and languages:** the user can choose the currency in which prices are shown and the language of the search interface.

**Search analytics:** tracking of search queries, applied filters, filter combinations and searches that return no results; a report with key search metrics for TravelMate Management.

**Platforms:** desktop and mobile web versions of the website.

2. ### **Out of Scope Functionality**

              To keep the project focused on search, we will not work on the following:

* The booking and payment flow. This project ends when the user selects a hotel; everything after that stays as it is now.  
  * Personal recommendations based on what the user searched or booked before. The default "Recommended" order of search results, which is based on business rules (hotel margin and partner agreements), is in scope (see FR-G-005).  
  * Voice search or search by free text, like "quiet hotel near the beach".  
  * Flights, car rental, tours or any other services. Only hotels are covered.  
  * Native mobile apps for iOS and Android. We work only on the website.  
  * A new review system. We will use the review scores that already exist.  
  * Loyalty programs, discounts and promo codes.  
  * Saved searches, price alerts and wishlists. These could be useful later, but they are not needed for the first version.

  3. ## **System Perspective**

     1. ### **Assumptions**

  The feature will be implemented as part of the TravelMate Platform:

1. TravelMate already has a database with information about all hotels: name, location, coordinates, amenities, photos and review scores. The project only needs to show this data in the search results and hotel cards and map, not collect it.  
2. Hotel partners or booking providers give us prices and availability through APIs, and these APIs are stable enough for real-time search.  
3. The existing review scores are reliable and can be used in the review score filter.  
4. The user survey reflects the needs of most TravelMate users.  
5. The current website architecture allows us to add the new search without rebuilding the whole site.  
6. The existing booking system can provide booking data (booking started, booking completed) for search analytics.

   2. ### **Constraints**

1. **Price display.** The total price on the hotel card must include all mandatory taxes and fees.  
2. **Accessibility.** The search must be usable with a keyboard and screen readers, as required for online booking services in the EU.  
3. **Performance.** Search results must appear in under 2 seconds, based on user expectations.  
4. **Budget and timeline.** Only the features listed in "In scope" are covered. Paid services (map provider, search engine) must fit into the approved budget.  
5. **Platform.** The project covers the website only (desktop and mobile web), not native apps.  
6. **Legal (GDPR).** EU law protects users' personal data. For TravelMate, this means:  
* search analytics collects only the data it really needs;  
* the data is stored securely;  
* analytics is collected only after the user agrees to analytics cookies.  
7. **Legal (EU consumer law).** EU law protects users from misleading information. For TravelMate, this means:  
* users can see how the search results are sorted;  
* hotels that are shown higher because they pay TravelMate are marked as "Sponsored";  
* marketing tags like "Only 1 room left" or "Best price" are shown only when they are true.(Omnibus Directive 2019/2161, Unfair Commercial Practices Directive)  
8. **Architecture.** The feature must work within the existing TravelMate platform architecture and use its current components and integrations

   3. ### **Risks**

1. **Slow partner APIs.** If partners respond slowly, search results may take longer than 2 seconds. Saving data for a long time is not a solution, because users may see rooms that are already sold.   
   Mitigation: save only data that rarely changes (photos, amenities) for a long time, update availability as soon as partners report changes, and check availability again when the user selects a hotel (see NFR-009).

2. **Partners without real-time updates**. Some partners may not send availability notifications, so their sold-out status can appear with a delay.   
   Mitigation: use a short cache time for these partners, check availability live on hotel selection, and monitor how often a "sold out" result appears only after the user selects a hotel

3. **Poor hotel data.** Missing or wrong amenities, coordinates or photos can make filters and the map show wrong results. 

            *Mitigation:* data check before launch and a person responsible for data updates.

4. **Peak season load.** During holidays and summer, many users search at the same time, and the system may slow down.

             *Mitigation:* load testing before peak periods.

5. **Map service costs.** The cost of the map provider can grow quickly with traffic. 

            *Mitigation:* check pricing and set usage limits.

6. **Scope creep.** Stakeholders may ask for extra features (for example, saved searches or recommendations) during the project. 

            *Mitigation:* every new request goes through separate approval

7. **Loss of hotel partners.** If search or filters work incorrectly (for example, because of missing amenities or wrong coordinates), some hotels may not appear in the results. These hotels get fewer bookings and may stop working with TravelMate.

                 *Mitigation:* check hotel data before launch, monitor how often each hotel appears in search results, and give partners a way to report problems.

.

4. ### **Issues**

The values currently specified for the maximum length of stay (FR-G-001.2), child age range (FR-G-001.3), are proposed values pending confirmation. The lists of supported currencies (FR-G-008) and languages (FR-G-009) are also subject to confirmation.

The use of the average nightly price for the price filter (FR-G-003.1) is proposed and requires confirmation from the Product Owner.

4. # **Stakeholder Requirements**

| Stakeholder                                                           | Interest in the project                                          |
| --------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Travelers                                                             | Find, compare and choose a suitable hotel quickly                |
| Business Owner (TravelMate Management)                                | More bookings, promotion of high-value hotels, search insights   |
| Hotel Partners                                                        | Correct hotel data and up-to-date availability in search results |
| Legal / Compliance                                                    | GDPR, EU consumer law, accessibility                             |
| IT Team (Frontend Devs, Backend Devs, DevOps, Security engineers, QA) | Build, secure, run, test and monitor the search                  |

The requirements in this document are prioritized as follows:

| Value | Rating   | Description                                                                                                            |
| ----- | -------- | ---------------------------------------------------------------------------------------------------------------------- |
| 1     | Critical | This requirement is critical to the success of the project. The project will not be possible without this requirement. |
| 2     | High     | This requirement is high priority, but the project can be implemented at a bare minimum without this requirement.      |
| 3     | Medium   | This requirement is somewhat important, as it provides some value but the project can proceed without it.              |
| 4     | Low      | This is a low priority requirement, or a “nice to have” feature, if time and cost allow it.                            |
| 5     | Future   | This requirement is out of scope for this project, and has been included here for a possible future release.           |

1. ## 

   ### ***Stakeholder Needs***

#### ***Travelers (Users)  Needs***

#### 

|  *ID*   | *Priority* | *Need*                                                                                                                                                                                                     | *Source*          | *Covered by*                           |
| :-----: | :--------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- | -------------------------------------- |
| *UN-01* |    *1*     | As a traveler, I want to start typing a city, region or hotel name and choose from suggestions, so that I can enter my destination quickly and without mistakes.                                           | *User survey, Q1* | *FR-G-001.1*                           |
| *UN-02* |    *1*     | As a traveler, I want to pick check-in and check-out dates in a calendar where weekends are clearly visible, so that I can plan my trip around my days off.                                                | *User survey, Q1* | *FR-G-001.2*                           |
| *UN-03* |    *1*     | As a traveler, I want to enter the number of adults, children and each child's age, so that I see the correct price for my family.                                                                         | *User survey, Q1* | *FR-G-001.3*                           |
| *UN-04* |    *1*     | As a traveler, I want to see results in 1–2 seconds, so that I don't lose time or leave the site.                                                                                                          | *User survey, Q1* | *NFR-001*                              |
| *UN-05* |    *1*     | As a traveler, I want to filter hotels by price per night with a slider, so that I only see hotels within my budget.                                                                                       | *User survey, Q2* | *FR-G-003.1,      FR-G-003.7*          |
| *UN-06* |    *1*     | As a traveler, I want to filter hotels by review score (for example, 8+), so that I only see well-rated hotels.                                                                                            | *User survey, Q2* | *FR-G-003.2,  FR-G-003.7*              |
| *UN-07* |    *1*     | As a traveler, I want to filter hotels with free cancellation, so that I can change my plans without losing money.                                                                                         | *User survey, Q2* | *FR-G-003.3,  FR-G-003.7*              |
| *UN-08* |    *1*     | As a traveler, I want to filter hotels by amenities (Wi-Fi, parking, breakfast), so that I only see hotels that have what I need.                                                                          | *User survey, Q2* | *FR-G-003.4 –  FR-G-003.6, FR-G-003.7* |
| *UN-09* |     1      | As a traveler, I want each hotel card to show the total price for the whole stay, the main room photo and the distance to the centre or a key point so that I can compare hotels without opening each one. | *User survey, Q3* | *FR-G-002.1 –  FR-G-002.5*             |
| *UN-10* |    *1*     | As a traveler, I want to switch from the list to a map, so that I can see where hotels are located.                                                                                                        | *User survey, Q3* | *FR-G-004.1 –  FR-G-004.3*             |

####  

#### ***Business Owner (TravelMate Management) Needs.***

| *ID*    | *Priority* | *Need*                                                                                                                                                                                                                | *Source*                         | *Covered by*                              |
| ------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- | ----------------------------------------- |
| *BN-01* | *1*        | As the business owner, I want more searches to end in a booking, so that the business becomes more profitable.                                                                                                        | *Business owner, Q1*             | *FR-G-002 – FR-G-007, FR-R-001, FR-R-002* |
| *BN-02* | *1*        | As the business owner, I want recommended hotels (higher margin, partner agreements) to be shown first by default, so that travelers see the offers most valuable to the business.                                    | *Business owner, Q1*             | *FR-G-005*                                |
| *BN-03* | *2*        | As the business owner, I want hotel cards to show marketing tags such as "Only 1 room left" and "Best price", so that travelers decide and book faster.                                                               | *Business owner, Q1*             | *FR-G-006*                                |
| *BN-04* | *1*        | As the business owner, I want a hotel booked on another site to disappear or show "No rooms available" within seconds, so that we never sell rooms that are already taken.                                            | *Business owner, Q2*             | *FR-G-007, NFR-009*                       |
| *BN-05* | *2*        | As the business owner, I want to know which searches and filter combinations return no results, so that I can add hotels in the segments where we lack offers.                                                        | *Business owner, Q3*             | *FR-R-001, FR-R-002*                      |
| *BN-06* | *2*        | As the business owner, I want the search to support several currencies and languages, so that TravelMate can grow in new markets.                                                                                     | *Business owner, Q3*             | *FR-G-008, FR-G-009*                      |
| *BN-07* | *2*        | As the business owner, I want reports on searches, conversion, popular filters and destinations, so that I can measure project success and plan marketing.                                                            | *Business owner, Q3; Objectives* | *FR-R-002*                                |
| *BN-08* | *1*        | As the business owner, I want the search to work on both desktop and mobile web, so that we don't lose travelers who search from their phones.                                                                        | *Project Scope (Platforms)*      | *NFR-002, NFR-011, NFR-012*               |
| *BN-09* | *2*        | As the business owner, I want travelers who get no results to see a clear message and suggestions for changing the search, so that they don't leave the site and the share of searches with no results stays below 5% | *Objectives (success criteria)*  | *FR-U-001*                                |

#### 

#### 

#### ***Hotel Partners Needs***

| *ID*    | *Priority* | *Need*                                                                                                                               | *Source*                         | *Covered by*                                       |
| ------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------- | -------------------------------------------------- |
| *PN-01* | *1*        | As a hotel partner, I want my hotel to appear with correct data (amenities, location, photos, price), so that I don't lose bookings. | *Risks (Loss of hotel partners)* | *FR-G-002.1 – FR-G-002.5, FR-G-003.4 – FR-G-003.6* |
| *PN-02* | *1*        | As a hotel partner, I want my availability changes to appear on TravelMate quickly, so that I avoid overbooking and complaints.      | *Business owner, Q2*             | *FR-G-007, NFR-009, FR-A-002*                      |
| *PN-03* | *2*        | As a hotel partner, I want my prices to be protected from bots copying them, so that competitors can't easily use my data.           | *Risks; Security*                | *FR-S-003, NFR-014*                                |

#### 

#### ***Legal Needs***

| *ID*    | *Priority* | *Need*                                                                                                                                                                                                                           | *Source*                        | *Covered by*                            |
| ------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- | --------------------------------------- |
| *LN-01* | *1*        | As the compliance owner, I need search analytics to collect only the data we really need, keep it anonymous and ask users for permission first, so that TravelMate follows EU data protection law (GDPR) and avoids fines.       | *Constraints (GDPR)*            | *FR-S-001, FR-S-005, FR-A-001, NFR-007* |
| *LN-02* | *1*        | As the compliance owner, I need users to see how results are sorted, hotels that pay for a higher place to be marked as "Sponsored", and marketing tags to be true, so that TravelMate follows EU consumer law and avoids fines. | *Constraints (EU consumer law)* | *FR-G-005, FR-G-006*                    |
| *LN-03* | *1*        | As the compliance owner, I need the total price to include all mandatory taxes and fees, so that prices are not misleading.                                                                                                      | *Constraints (Price display)*   | *FR-G-002.3*                            |
| *LN-04* | *1*        | As the compliance owner, I need the search to meet accessibility rules, so that people with disabilities can use it.                                                                                                             | *Constraints (Accessibility)*   | *NFR-005*                               |

#### 

#### ***IT Team Needs***

| *ID*     | *Priority* | *Need*                                                                                                                                                                                             | *Source*                                        | *Covered by*                 |
| -------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | ---------------------------- |
| *ITN-01* | *1*        | As the IT team, we need the system to handle peak-season traffic, so that search stays fast during holidays.                                                                                       | *Risks (Peak season load)*                      | NFR-003, NFR-004, NFR-010.   |
| *ITN-02* | *1*        | As the IT team, we need access keys to partner and Google services to be kept safe, and the server to reject harmful requests, so that no one can steal data or use our paid services at our cost. | *Risks; Security*                               | FR-S-002, FR-S-003, FR-S-006 |
| *ITN-03* | *2*        | As the IT team, we need errors from the site and partner APIs to be logged and monitored, so that we can find and fix problems quickly.                                                            | *Risks (Slow partner APIs)*                     | *FR-A-002, NFR-006*          |
| *ITN-04* | *1*        | As the IT team, we need all data sent between the browser and the server to be encrypted, so that search data cannot be intercepted and browsers do not mark the site as "Not secure".             | Constraints (GDPR); Security                    | NFR-013                      |
| *ITN-05* | *2*        | As the IT team, we need hotel photos and pages to load quickly for users anywhere, so that search stays fast (under 2 seconds) and our servers are not overloaded.                                 | Constraints (Performance)                       | NFR-008, NFR-011             |
| *ITN-06* | *2*        | As the IT team, we need usage of paid services (Google Maps/Places, partner APIs) to be limited and monitored, so that costs stay within the approved budget.                                      | Risks (Map service costs); Constraints (Budget) | NFR-014, FR-S-006.           |

2. ## **Functional Requirements**

| Req\#                            | Priority | Description                                                                                                                                                                                                                                                                                                                  | Rationale                                                                                                                                                                                                   | Impacted Stakeholders                                                               |
| -------------------------------- | :------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| **General / Base Functionality** |          |                                                                                                                                                                                                                                                                                                                              |                                                                                                                                                                                                             |                                                                                     |
| FR-G-001.1                       |    1     | The system shall allow the user to enter a destination (city, region or hotel name), show suggestions after the user types at least 2 letters, and start the search only after the user selects a destination from the suggestions.                                                                                          | Survey: users expect a smart destination field with autocomplete. Choosing from suggestions prevents typing mistakes and searches with no results.                                                          | Travelers, Hotel partners, TravelMate Management, IT team                           |
| FR-G-001.2                       |    1     | The system shall allow the user to select check-in and check-out dates in a calendar with weekends highlighted, for a stay of up to 31 nights, starting from today.                                                                                                                                                          | Survey: users want a calendar that clearly shows weekends. Date checks prevent invalid searches                                                                                                             | Travelers, Hotel partners, TravelMate Management, IT team                           |
| FR-G-001.3                       |    1     | The system shall allow the user to enter the number of adults and children, and the age of each child (0–17).                                                                                                                                                                                                                | Survey: the age of children has a strong effect on the price. Without it, the price shown may be wrong.                                                                                                     | Travelers, Hotel partners, TravelMate Management, IT team                           |
| FR-G-002.1                       |    1     | The system shall display available hotels as a list with the total number of hotels found.                                                                                                                                                                                                                                   | Survey: users want to compare hotels without opening each one                                                                                                                                               | Travelers, Hotel partners, TravelMate Management, IT team                           |
| FR-G-002.2                       |    1     | The system shall display the main room photo for each hotel, or a placeholder if no photo is available.                                                                                                                                                                                                                      | Survey: users want to see a photo of the main room in the results.                                                                                                                                          | Travelers, Hotel partners, TravelMate Management, IT team                           |
| FR-G-002.3                       |    1     | The system shall display the total price for the whole stay, including all mandatory taxes and fees, in the selected currency.                                                                                                                                                                                               | Survey: users want to see the total price for the whole stay. Required by Constraints (Price display).                                                                                                      | Travelers, Hotel partners, TravelMate Management, IT team                           |
| FR-G-002.4                       |    1     | The system shall display the hotel's review score, or "No reviews yet" if there is none.                                                                                                                                                                                                                                     | Survey: users choose hotels by review score                                                                                                                                                                 | Travelers, Hotel partners, TravelMate Management, IT team                           |
| FR-G-002.5                       |    1     | The system shall display the distance from the hotel to the city centre or to a point selected by the user.                                                                                                                                                                                                                  | Survey: users want to see the distance to the city centre or a key point.                                                                                                                                   | Travelers, Hotel partners, TravelMate Management, IT team                           |
| FR-G-003.1                       |    1     | The system shall allow the user to filter hotels by a minimum and maximum average price per night.                                                                                                                                                                                                                           | Survey: price per night is one of the top 3 filters; users expect to set it with a slider.                                                                                                                  | Travelers, Hotel partners, TravelMate Management,IT team                            |
| FR-G-003.2                       |    1     | The system shall allow the user to show only hotels with a review score of 8 or higher.                                                                                                                                                                                                                                      | Survey: review score (at least 8+) is one of the top 3 filters.                                                                                                                                             | Travelers, Hotel partners, TravelMate Management,IT team                            |
| FR-G-003.3                       |    1     | The system shall allow the user to show only hotels with free cancellation.                                                                                                                                                                                                                                                  | Survey: free cancellation is one of the top 3 filters.                                                                                                                                                      | Travelers, Hotel partners, TravelMate Management,IT team                            |
| FR-G-003.4                       |    1     | The system shall allow the user to show only hotels that offer Wi-Fi                                                                                                                                                                                                                                                         | Survey: Wi-Fi is one of the amenities users need to filter by.                                                                                                                                              | Travelers, Hotel partners, TravelMate Management,IT team                            |
| FR-G-003.5                       |    1     | The system shall allow user to show only hotels that offer Parking                                                                                                                                                                                                                                                           | Survey: parking is one of the amenities users need to filter by.                                                                                                                                            | Travelers, Hotel partners, TravelMate Management,IT team                            |
| FR-G-003.6                       |    1     | The system shall allow users to show hotels  where breakfast is available.                                                                                                                                                                                                                                                   | Survey: breakfast is one of the amenities users need to filter by.                                                                                                                                          | Travelers, Hotel partners, TravelMate Management,IT team                            |
| FR-G-003.7                       |    1     | The system shall allow the user to combine filters, see the applied filters, and remove them one by one or all at once. The results update after each change; when several amenities are selected, only hotels with all of them are shown.                                                                                   | Survey: users want to narrow down results according to their needs                                                                                                                                          | Travelers, Hotel partners, TravelMate Management,IT team                            |
| FR-G-004.1                       |    1     | The system shall allow the user to switch between the list view and the map view at any time. Applied filters and sorting are kept after switching.                                                                                                                                                                          | Survey: many users want to open a map right from the list.                                                                                                                                                  | Travelers, Hotel partners, TravelMate Management,IT team                            |
| FR-G-004.2                       |    1     | The system shall display on the map the same hotels as in the list, with the same filters applied.                                                                                                                                                                                                                           | Survey: many users want to see a map to understand where hotels are located                                                                                                                                 | Travelers, Hotel partners, TravelMate Management,IT team                            |
| FR-G-004.3                       |    1     | The system shall display short information about a hotel (name, main room photo, review score, total price) when the user selects it on the map. From there, the user can select the hotel.                                                                                                                                  | Survey: many users want to see a map to understand where hotels are located. Short hotel information on the map makes the search faster: users can compare and choose hotels without going back to the list | Travelers, Hotel partners, TravelMate Management,IT team                            |
| FR-G-005                         |    1     | The system shall show results in "Recommended" order by default, based on TravelMate's business rules. Paid or partner placement is marked as "Sponsored", a short explanation of the ranking is available, and the user can sort results by price (lowest first), review score (highest first) or distance (closest first). | Business owner interview: promote higher-value hotels to increase conversion. Sorting makes it easier to compare hotels. Marking paid placement is required by EU consumer law (see Constraints).           | Travelers, Hotel partners, TravelMate Management,IT team                            |
| FR-G-006                         |    2     | The system shall display marketing tags ("Only X rooms left", "Best price") only when current partner data supports them.                                                                                                                                                                                                    | Business owner interview: tags encourage users to choose and book. Tags based on false data are an unfair commercial practice and damage user trust (see Constraints: Legal (EU consumer law)).             | Travelers, Hotel partners, TravelMate Management, Legal, IT team                    |
| FR-G-007                         |    1     | The system shall show a hotel as "No rooms available" or remove it from the results when it has no available rooms for the selected dates                                                                                                                                                                                    | Business owner interview: if a hotel is booked on another site, it must disappear from results within seconds. Prevents users from choosing rooms that are already sold.                                    | Travelers, Hotel partners, TravelMate Management, IT team                           |
| FR-G-008                         |    2     | The system shall allow the user to choose the currency in which prices are shown.                                                                                                                                                                                                                                            | Business owner interview: multi-currency support is required for international users. Users compare prices more easily in their own currency.                                                               | Travelers, TravelMate Management, IT team                                           |
| FR-G-009                         |    2     | The system shall allow the user to choose the language of the search interface.                                                                                                                                                                                                                                              | Business owner interview: language versions are needed to grow in new markets.                                                                                                                              | Travelers, TravelMate Management, IT team                                           |
| **Security Requirements**        |          |                                                                                                                                                                                                                                                                                                                              |                                                                                                                                                                                                             |                                                                                     |
| FR-S-001                         |    1     | Search analytics is collected only after the user accepts analytics cookies.                                                                                                                                                                                                                                                 | GDPR compliance and protection of user data.                                                                                                                                                                | Travelers, Legal, TravelMate Management, IT team                                    |
| FR-S-002                         |    1     | The system shall check all search data on the server and reject invalid values and code used in attacks                                                                                                                                                                                                                      | Requests can be sent to the server directly, without using the website interface. Protects against attacks such as XSS and SQL injection.                                                                   | Travelers, TravelMate Management, Backend Devs, DevOps, Security engineers, QA      |
| FR-S-003                         |    1     | Requests to partner APIs (hotel prices and availability) are sent only from the backend. Partner API keys are never visible in the browser                                                                                                                                                                                   | Partner keys give access to commercial data and cannot be restricted by domain. If exposed, they can lead to data leaks and extra costs.                                                                    | TravelMate Management, Hotel partners, Backend Devs, DevOps, Security engineers, QA |
| FR-S-005                         |    2     | Search analytics stores IP addresses in anonymised form.                                                                                                                                                                                                                                                                     | GDPR: we don't need to know who exactly searched, only what was searched.                                                                                                                                   | Travelers, Legal, TravelMate Management, IT team                                    |
| FR-S-006                         |    1     | Keys for paid Google services (Maps, Places) are kept out of the source code and work only on the TravelMate website, with usage limits and budget alerts.                                                                                                                                                                   | Google APIs are paid per request. If a key is stolen, others can use it at TravelMate's cost or reach the request limit and break the search                                                                | TravelMate Management, Frontend Devs, DevOps, Security engineers, QA                |
| **Reporting Requirements**       |          |                                                                                                                                                                                                                                                                                                                              |                                                                                                                                                                                                             |                                                                                     |
| FR-R-001                         |    1     | The system shall record search events only after cookie consent  (destination, dates, guests, filters, sorting, number of results, selected hotel) and mark searches with no results. A search session ID links each search to booking events.                                                                               | Business owner interview: the owner wants to know which filters return no results. The data is needed to measure the project's success criteria.                                                            | TravelMate Management, IT team,                                                     |
| FR-R-002                         |    2     | The system shall provide TravelMate Management with a report for a selected period: number of searches, conversion rate, average time to booking, most used filters, top destinations, and searches and filter combinations with no results.                                                                                 | Needed to measure project goals (conversion rate, share of searches with no results) and to find segments where TravelMate needs more hotels.                                                               | TravelMate Management, IT Team,                                                     |
| **Usability Requirements**       |          |                                                                                                                                                                                                                                                                                                                              |                                                                                                                                                                                                             |                                                                                     |
| FR-U-001                         |    1     | If a search returns no results, the system shows a clear message and suggests how to change the search: other dates, a nearby destination, or removing some filters.                                                                                                                                                         | Users should not hit a dead end and leave the site. Supports the success criterion of less than 5% searches with no results.                                                                                | Travelers, TravelMate Management, IT Team,                                          |
| **Audit Requirements**           |          |                                                                                                                                                                                                                                                                                                                              |                                                                                                                                                                                                             |                                                                                     |
| FR-A-001                         |    1     | The system keeps a record of each user's cookie consent (date, time, choice).                                                                                                                                                                                                                                                | Required to prove GDPR compliance.                                                                                                                                                                          | Travelers, TravelMate Management, IT team                                           |
| FR-A-002                         |    2     | The system logs errors from partner APIs (date, time, partner, type of error).                                                                                                                                                                                                                                               | Helps find and fix problems with prices and availability quickly. Shows which partner caused a problem if hotels were missing from search results.                                                          | Hotel partners, TravelMate Management, IT team                                      |

   3. ## **Non-Functional Requirements**

| ID      | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NFR-001 | **Performance:** 95% of search requests return results in under 2 seconds. Autocomplete suggestions appear in under 0.5 seconds.                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| NFR-002 | **Compatibility:** the search works on desktop and mobile in the latest two versions of Chrome, Safari, Firefox and Edge.                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| NFR-003 | **Availability:** the search is available 99.5% of the time each month, not counting planned maintenance.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| NFR-004 | **Concurrent users:** the system supports at least 1,000 searches at the same time during peak seasons while still meeting the response times in NFR-001                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| NFR-005 | **Accessibility:** the search form, filters and results meet WCAG 2.1 level AA (keyboard navigation, screen reader support, enough colour contrast).                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| NFR-006 | **Monitoring:** frontend and backend errors are tracked in real time with an error monitoring tool (for example, Sentry). The IT team gets an alert when more than 1% of search requests end with an error within 5 minutes, or when the 95th percentile of search response time goes above 2 seconds.                                                                                                                                                                                                                                                                                   |
| NFR-007 | **Data location:** user data and search analytics are stored on servers located in the EU                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| NFR-008 | **Image delivery:** hotel photos are delivered through a CDN from the server closest to the user. Images are optimised for web (modern formats such as WebP, sizes matched to the screen) and load only when they appear on the screen (lazy loading).                                                                                                                                                                                                                                                                                                                                   |
| NFR-009 | **Data freshness:** when rooms are sold out at the partner, search results show "No rooms available" within 5 seconds for partners that send change notifications (webhooks) and within 60 seconds for partners without such notifications. Static hotel data (name, photos, amenities, coordinates) may be cached for up to 24 hours, prices for up to 10 minutes. When the user selects a hotel, price and availability are checked again with the partner before the user is passed to the existing booking flow. If the price has changed, the user sees the new price at this step. |
| NFR-010 | **Scalability:** the system automatically adds server resources so that the system handles at least 3 times the normal number of searches while still meeting NFR-001, and reduces them when traffic goes down                                                                                                                                                                                                                                                                                                                                                                           |
| NFR-011 | **Core Web Vitals (desktop and mobile):** the search and results pages meet Google's "good" thresholds for at least 75% of visits, measured separately on desktop and on mobile devices: Largest Contentful Paint (LCP) under 2.5 s, Interaction to Next Paint (INP) under 200 ms, Cumulative Layout Shift (CLS) under 0.1.                                                                                                                                                                                                                                                              |
| NFR-012 | **Responsive design:** the search form, filters, results list and map adapt to the screen size and work on screens from 360 px wide (mobile) to desktop. On mobile, all actions are available, buttons and links are easy to tap (at least 44×44 px), and no horizontal scrolling is needed.                                                                                                                                                                                                                                                                                             |
| NFR-013 | **Security:** all data between the browser, the server and partner APIs is sent over HTTPS. HTTP requests are redirected to HTTPS.                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| NFR-014 | **Rate Limiting**: The system shall allow no more than 20 search requests per minute from one IP address. If the limit is exceeded, the user must pass a CAPTCHA; otherwise, requests from this IP address are blocked for 10 minutes                                                                                                                                                                                                                                                                                                                                                    |

