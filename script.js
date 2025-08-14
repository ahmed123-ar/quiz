const quizData = [
  {
    question: "What is the full form of HTML?",
    choice1: "Hyper Trainer Marking Language",
    choice2: "Hyper Text Markup Language",
    choice3: "Hyper Text Markdown Language",
    choice4: "HighText Machine Language",
    ans: "Hyper Text Markup Language" ,
    ident : "HTML_fullform"
  },
  {
    question: "Which language is used for styling web pages?",
    choice1: "HTML",
    choice2: "JQuery",
    choice3: "CSS",
    choice4: "XML",
    ans: "CSS" ,
    ident : "style_lang"
  },
  {
    question: "Which is not a JavaScript framework?",
    choice1: "Python Script",
    choice2: "JQuery",
    choice3: "NodeJS",
    choice4: "ReactJS",
    ans: "Python Script" ,
    ident : "JS_framework"
  },
  {
    question: "Which is used for Connect To Database?",
    choice1: "PHP",
    choice2: "HTML",
    choice3: "JS",
    choice4: "All",
    ans: "PHP" ,
    ident : "Database"
  },
  {
    question: "Inside which HTML element do we put the JavaScript?",
    choice1: "<js>",
    choice2: "<script>",
    choice3: "<scripting>",
    choice4: "<javascript>",
    ans: "<script>" ,
    ident : "js_element"
  },
  {
    question: "How do you write 'Hello World' in an alert box?",
    choice1: "msgBox('Hello World');",
    choice2: "alertBox('Hello World');",
    choice3: "msg('Hello World');",
    choice4: "alert('Hello World');",
    ans: "alert('Hello World');" ,
    ident : "js_alert"
  },
  {
    question: "Which HTML tag is used to define an internal style sheet?",
    choice1: "<style>",
    choice2: "<css>",
    choice3: "<script>",
    choice4: "<link>",
    ans: "<style>" ,
    ident : "internal_style"
  },
  {
    question: "Which is not a valid HTML tag?",
    choice1: "<body>",
    choice2: "<div>",
    choice3: "<header>",
    choice4: "<foot>",
    ans: "<foot>" ,
    ident : "wrong_tag" ,
  },
  {
    question: "What does CSS stand for?",
    choice1: "Colorful Style Sheets",
    choice2: "Cascading Style Sheets",
    choice3: "Computer Style Sheets",
    choice4: "Creative Style Sheets",
    ans: "Cascading Style Sheets" ,
    ident : "css_fullform"
  },
  {
    question: "Which property is used to change the background color?",
    choice1: "backgroundColor",
    choice2: "color",
    choice3: "bgColor",
    choice4: "background-color",
    ans: "background-color" ,
    ident : "back_color"
  }
];

let question_number = 0
let score = 0
let choice_selected = ""
let btn_submit
let btn_next
let restart
let question = document.querySelector(".question")
let main = document.querySelector(".choices_main")
let btn_main = document.querySelector(".btn_cont")

function display_question (number) {
    main.innerHTML = "";
    btn_main.innerHTML = "";
    choice_selected = "";


    question.innerText = quizData[number].question

    for(i=1 ; i<=4 ; i++){
      let container = document.createElement("label")
      container.classList.add("choice_con")
      main.appendChild(container)
    
      let input = document.createElement("input")
      input.setAttribute("type" , "radio")
      input.setAttribute("name" , quizData[number].ident)
      input.setAttribute("value" , quizData[number]["choice" + i])
      input.classList.add("inp")
      container.appendChild(input)
  
      let span = document.createElement("span")
      span.innerText = quizData[number]["choice" + i]
      container.appendChild(span)

    }

    btn_submit = document.createElement("button")
    btn_submit.innerText = "submit"
    btn_submit.classList.add("submit_button")
    btn_submit.classList.add("btn_disabled")
    btn_main.appendChild(btn_submit)

    btn_next = document.createElement("button")
    btn_next.innerText = "next"
    btn_next.classList.add("next_button")
    btn_next.classList.add("btn_disabled")
    btn_main.appendChild(btn_next)

    choice_fetch()
    submit_check()
    display_next()



  }

  function choice_fetch() {
    all_choices = document.querySelectorAll(".inp")
    all_choices.forEach(function(each_choice){
      each_choice.addEventListener("click" , function(det1){
        choice_selected = det1.target.value

        btn_submit.classList.remove("btn_disabled")

      })
    })
  }

  function submit_check () {
    btn_submit.addEventListener("click" , function () {
      console.log(choice_selected)
      console.log(quizData[question_number].ans)
      if (choice_selected === quizData[question_number].ans){
        score ++
        main.innerHTML = ""
        let conclusion = document.createElement("div")
        conclusion.classList.add("conclusion_right")
        conclusion.innerText = "correct answer"
        main.appendChild(conclusion)

      }else{
        main.innerHTML = ""
        let conclusion = document.createElement("div")
        conclusion.classList.add("conclusion_fail")
        conclusion.innerText = "wrong answer"
        main.appendChild(conclusion)
      }
      btn_next.classList.remove("btn_disabled")
      btn_submit.classList.add("btn_disabled")
    })
  }

  function display_next () {
    btn_next.addEventListener("click" , function () {
      main.innerHTML = ""
      question_number++
      if(question_number < quizData.length){
        display_question(question_number)
      }else{
        let res = document.createElement("div")
        res.classList.add("result")
        res.innerText = `quiz completed! Your score is ${score} / ${quizData.length}`
        main.appendChild(res)

        btn_next.classList.add("btn_disabled")

        restart = document.createElement("button")
        restart.classList.add("res_btn")
        restart.innerText = "restart"
        main.appendChild(restart)

        restart.addEventListener("click" , function () {
          question_number = 0
          score=0
          app()
        })

        question.innerText = ""
      }
    })
  }

function app () {
  display_question(question_number)
  // choice_fetch()
  // submit_check()
  // display_next()
}

app()









