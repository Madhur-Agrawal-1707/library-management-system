const express = require('express');
const {users} = require('../data/users.json');
const router = express.Router();

/** 
 * Route: /users
 * Method: GET
 * Description: Get all the list of the users in the system
 * Access: Public
 * Parameters: None
 */
router.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        data: users
    });
})  

/** 
 * Route: /users/id
 * Method: GET
 * Description: Get a user by their id in the system
 * Access: Public
 * Parameters: id
 */
router.get('/:id', (req, res) => {
    const {id} = req.params;
    const user = users.find((each) => each.id === id);
    if (!user) {
        return res.status(404).json({
            success: false,
            message: `User not found with id ${id}` 
        });
    }
    res.status(200).json({
        success: true,
        data: user
    });
});

/** 
 * Route: /users
 * Method: POST
 * Description: Create a user in the system
 * Access: Public
 * Parameters: id
 */
router.post('/', (req, res) => {
    const {id, name, surname,email, subscriptionType, subscriptionDate} = req.body;
    if (!id || !name || !surname || !email || !subscriptionType || !subscriptionDate) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }
    const user = users.find((each) => each.id === id);

    if (user) {
        return res.status(400).json({
            success: false,
            message: `User already exists with id ${id}`
        });
    }
    users.push({id, name, email, surname, subscriptionType, subscriptionDate});
    res.status(201).json({
        success: true,
        message: "User created successfully",
        data: users
    });
}
);

/** 
 * Route: /users/:id
 * Method: PUT
 * Description: Update a user in the system by their id
 * Access: Public
 * Parameters: id
 */
router.put('/:id', (req, res) => {
    const {id} = req.params;
    const {data} = req.body; 
    
    // check if the user exists in the system
    const user = users.find((each) => each.id === id);
    if (!user) {
        return res.status(404).json({
            success: false,
            message: `User not found with id ${id}`
        });
    }
    
    // object.assign(user,data) can also be used to update the user details
    const updatedUser = users.map((each) => {
        if (each.id === id) {
            return {
                ...each,
                ...data
            }
        }
        return each;
    });
    res.status(200).json({
        success: true,
        message: "User updated successfully", 
        data: updatedUser
    });
});

/** 
 * Route: /users/:id
 * Method: DELETE
 * Description: Delete a user in the system by their id
 * Access: Public
 * Parameters: id
 */
router.delete('/:id', (req, res) => {
    const {id} = req.params;
    
    // check if the user exists in the system
    const user = users.find((each) => each.id === id);
    if (!user) {
        return res.status(404).json({
            success: false,
            message: `User not found with id ${id}`
        });
    }

    // if the user exists, filter out the user from the users array
    const updatedUsers = users.filter((each) => each.id !== id);
    res.status(200).json({
        success: true,
        message: "User deleted successfully", 
        data: updatedUsers
    });
});

module.exports = router;

/**
 * Route: /users/subscription-details/:id
 * Method: GET
 * Description: Get subscription details for a user
 * Access: Public
 * Parameters: ID
 
*/
router.get('/subscription-details/:id', (req, res) => {
    const {id} = req.params;
    const user = users.find((each) => each.id === id);
    if (!user) {
        return res.status(404).json({
            success: false,
            message: `User not found with id ${id}`
        });
    }   
    
    const getDateInDays = (data = '') => {
        let date;
        if (data) {
            date = new Date(data);
        } else {
            date = new Date();
        }
        let days = Math.floor(data/ (1000 * 60 * 60 * 24));
        return days;
    };

    const subscriptionType = (date) =>{
        if(user.subscriptionType === "Basic") {
            date = date + 90;
        } else if (user.subscriptionType === "Standard") {
            date = date + 180;
        } else if (user.subscriptionType === "Premium") {
            date = date + 365;
        }
        return date;
    };

    //subcription expiration calculation
    // january 1, 1970 UTC // milliseconds

    let returnDate = getDateInDays(user.returnDate);
    let currentDate = getDateInDays();
    let subscriptionDate = getDateInDays(user.subscriptionDate);
    let subscriptionExpiration = subscriptionType(subscriptionDate);
    
    const data = {
        ...user,
        subscriptionExpired: subscriptionExpiration < currentDate,
        subscriptionDaysLeft: subscriptionExpiration - currentDate,
        daysLeftForExpiration: returnDate - currentDate,
        returnDate: returnDate < currentDate ? "Book is overdue" : returnDate,
        fine: returnDate < currentDate ? subscriptionExpiration <= currentDate ? 200 : 100 : 0
    }
    
    
    res.status(200).json({
        success: true,
        data: data,
    });
});

module.exports = router;
