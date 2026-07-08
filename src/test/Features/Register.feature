@regression
Feature: Register feature for DemoWebShop website 

Scenario:

Given the user is on the demowebshop website
When the user click the register link
When the user click the gender radio button
And the user enter the first name 
And the user enetr the last name 
And the user enter the email
And the user enter the password 
And the user enter the confirmpassword 
And the user click the register button 
Then the user see the your registration completed 
And click the continue button
Then user can see logout link 
