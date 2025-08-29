package com.ug.Quiz.App.service;

import com.ug.Quiz.App.dto.User;
import com.ug.Quiz.App.entity.Question;
import com.ug.Quiz.App.repo.QuestionRepo;
import com.ug.Quiz.App.repo.UserRepo;
import org.antlr.v4.runtime.misc.NotNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static com.ug.Quiz.App.repo.QuestionRepo.*;
import static java.util.Arrays.*;

@Service
public class LoginService {
    @Autowired
    private UserRepo userRepo;
    @Autowired
    private QuestionRepo questionRepo;


    public String getUSer(String email,String password){
        Optional user =userRepo.findById(email);
        if (user.isPresent()){
            User dbuser = (User) user.get();
            if (dbuser.getPassword().equalsIgnoreCase(password)){
                return "Login Successful";
            }
            else return "Invalid Password";
        }
        else return "Invalid ID";

    }
    public String addUser(User newuser){
        if(userRepo.findById(newuser.getEmail()).isPresent()){
            return "Already Registered";
        }
        else {
            userRepo.save(newuser);
            return "Registered Successfully";
        }
    }
    public List<Question> getQuestion(){

        return questionRepo.findAll();
    }
    public void addQuestion(Question question){
        questionRepo.save(question);
       // Question q1= new Question("2+3","5", Arrays.asList("1","2","5","6"));
        //questionRepo.save(q1);
    }


    public void addAllQuestions(List<Question> questions) {
        questionRepo.saveAll(questions);
    }
}
