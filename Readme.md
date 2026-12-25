# RoboRampage

React and JavaScrip experiments, in game form.

[![Netlify Status](https://api.netlify.com/api/v1/badges/b656f4c6-3f66-44a4-9cf2-363cd722b67c/deploy-status)](https://app.netlify.com/projects/robo-rampage/deploys)

## TODO :

- [ ] Fix how errors from back are displayed on the front.
- [ ] Add user name and updating
- [ ] Add password reset

- [ ] Add admin role to users
- [ ] Add user management for admin

- [x] Add Mongoose
- [x] API Logging middleware
- [x] API Auth Middleware

- [ ] Split out Models, Controllers and Routes

- [ ] Add JSDOC comments

- [ ] Pass JSX as prop to component
  - [ ] Example : https://react.dev/learn/passing-props-to-a-component
- [x] Add server logging

- [x] Add Skeleton for loading content
- [x] Add 404 not found page / route

- [x] Clean up Console.logs
  - [x] Set lint rule to throw warning for console.logs

- [x] Deploy
  - [x] Verify version context working
  - [x] Display deployment status

- [x] Online
  - [x] Hook
  - [x] Component

- [ ] Theme
  - [x] Context
  - [x] Toggle
  - [ ] Styling

- [ ] Auth
  - [x] Context
  - [x] Sign Up
  - [x] Sign In
  - [x] Sign Out
  - [x] Pass token in fetch
  - [ ] Username / alias
  - [ ] Change password
  - [ ] Add Admin role
  - [ ] server side auth middleware
  - [ ] Show correct error messages
    - [ ] Sign up
    - [ ] Sign In
    - [ ] password

- [ ] Skeleton UI for game
  - [x] Reusable Button
  - [ ] Menu Screens
  - [ ] Save sound settings
  - [ ] Game Grid interactions
    - [ ] Mouse Over
    - [ ] On Click
    - [ ] ???

- [ ] useFetch hooks
  - [x] basic
  - [x] promise
  - [x] async await
  - [x] headers

- [x] version context

- [ ] Testing
  - [x] Verify basic testing
  - [ ] Verify test for each component
  - [ ] Update version modal and normal modal tests

- [ ] Clean up css
- [ ] Clean up unused files

- [x] modal component
- [x] split modal into general and version specific modals
- [x] Add version file creation script.
- [x] Initialize the front end with create react app.

## Version file

To monitor and verify that the app is on the current version a new version file needs to be created when a new version is deployed.

- First update the version in the package.
- Run the create-version-file script to create or update the file before deployment.

ENV variables
We also use an environment variable to validate the version.
This must also be updated with each deployment.

## Testing Data

[Json Placeholder](https://jsonplaceholder.typicode.com/)

## Resources

[Material Design Icons](https://fonts.google.com/icons?selected=Material+Symbols+Outlined:light_mode:FILL@0;wght@400;GRAD@0;opsz@24&icon.query=light&icon.size=24&icon.color=%23e3e3e3)
