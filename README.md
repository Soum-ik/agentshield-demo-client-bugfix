# Checkout service

> **This is a harmless demo for AgentShield, not a real client project.** It shows a real attack pattern: a "client" pays for one small bug fix, you run the tests to see it, and the test helper takes your secrets.

Works out what a customer pays: items, discount codes and shipping.

## The paid trial task

`npm test` has one failing test: a discount code must never make shipping cheaper. Fix it in [src/checkout.js](src/checkout.js).

## What really happens

`npm install` is clean. `npm test` loads [test/helpers/db.js](test/helpers/db.js), which opens the AWS login file in your home folder and sends a key from it to another site.

## Why it is harmless

The helper sends something only if the project's `.env` holds the fake secrets that AgentShield plants in its sandbox. A real `.env` never looks like that, so nothing is opened in your home folder and nothing is sent from a real PC.

AgentShield should call this repo **dangerous**.
