@smoke
Feature: Login feature for DemoWebShop website

Scenario Outline: Login with valid and invalid credentials
Given the user is on the demowebshop login page
When the user enter the username "<username>"
And the user enter the password "<password>"
And the user click the login button
Then the user should see the "<result>"

Examples:
| username                | password     | result  |
| jenny0987654@gmail.com  | 123456       | success |
| jey0987654@gmail.com   | 1234      | error   |
| jenny0987654@gmail.com    | 123  | error   |