package com.ug.Quiz.App.entity;

import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
public class Question {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private String question ;
    private  String answer;
    @ElementCollection
    @CollectionTable(name = "Q_option", joinColumns = @JoinColumn(name = "Q_id"))
    @Column(name = "options ")
    private List<String> option;

    public Question() {

    }

    public Question( String question, String answer, List<String> option) {


        this.question = question;
        this.answer = answer;
        this.option = option;
    }

    public int getId() {
        return id;
    }


    public String getQuestion() {
        return question;
    }

    public void setQuestion(String question) {
        this.question = question;
    }

    public String getAnswer() {
        return answer;
    }

    public void setAnswer(String answer) {
        this.answer = answer;
    }

   public List<String> getOption() {
        return option;
    }

    public void setOption(List<String> option) {
        this.option = option;
    }
}
