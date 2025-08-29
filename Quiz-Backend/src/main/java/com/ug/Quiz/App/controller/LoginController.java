package com.ug.Quiz.App.controller;

import com.ug.Quiz.App.entity.Question;
import com.ug.Quiz.App.dto.User;
import com.ug.Quiz.App.service.LoginService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/quiz")
public class LoginController {
    @Autowired
    LoginService service;

    @GetMapping("/login")
    public String UserLogin(@RequestParam String email, String password){

         return service.getUSer(email,password);
    }

    @PostMapping("Register")
    public String registerUser(@RequestBody User newuser){

        return service.addUser(newuser);
    }
    @GetMapping("/question")
    public List<Question> getQuestion(){
        return service.getQuestion();

    }
    @PostMapping("/add")
    public void addQuestion(@RequestBody Question question){

        service.addQuestion(question);
    }
    @PostMapping("/addAll")
    public void addAllQuestion(@RequestBody List<Question> questions){
        service.addAllQuestions(questions);
    }


}
