import { useState, useEffect } from "react";

const PROGRAMS = [
  {
    id: 1, title: "Appointment Booking", exNo: "Ex. No: 4",
    aim: "To develop an appointment booking system for clinics or professionals, allowing users to schedule, confirm, and manage their appointments.",
    algorithm: ["Start the program.","Create a list to store appointment details.","Display menu options to the user.","Get user input and add appointment details.","View, search, or delete appointments based on choice.","Repeat the process until user selects exit.","Stop the program."],
    concepts: [
      {id:"list",   label:"List",          desc:"appointments = []  stores all appointment dicts"},
      {id:"dict",   label:"Dictionary",    desc:"Each appointment has name, doctor, date, time keys"},
      {id:"input",  label:"input variable",desc:"Captures user data: name, doctor, date, time"},
      {id:"append", label:"append",        desc:"appointments.append(appointment)"},
      {id:"enum",   label:"enumerate",     desc:"enumerate(appointments, start=1) for numbered list"},
      {id:"loop",   label:"Loop",          desc:"while True loop in menu() until Exit"},
      {id:"ifcond", label:"if Condition",  desc:"if/elif checks user menu choice"},
      {id:"try",    label:"try-except",    desc:"Handles invalid index input in delete"},
      {id:"pop",    label:"pop()",         desc:"appointments.pop(index) removes a record"},
      {id:"menu",   label:"Menu",          desc:"menu() is the entry point driving all actions"},
    ],
    functions: [
      {id:"add",    name:"def add_appointment()",    conceptIds:["list","dict","input","append"],
       code:`def add_appointment():
    name   = input("Enter patient name: ")
    doctor = input("Enter doctor/professional name: ")
    date   = input("Enter date (YYYY-MM-DD): ")
    time   = input("Enter time (HH:MM): ")
    appointment = {
        "name":   name,
        "doctor": doctor,
        "date":   date,
        "time":   time
    }
    appointments.append(appointment)
    print("Appointment added successfully!\\n")`},
      {id:"view",   name:"def view_appointments()",  conceptIds:["list","enum"],
       code:`def view_appointments():
    if not appointments:
        print("No appointments found.\\n")
        return
    print("\\nAll Appointments:")
    for i, appt in enumerate(appointments, start=1):
        print(f"{i}. {appt['name']} with "
              f"{appt['doctor']} on "
              f"{appt['date']} at {appt['time']}")
    print()`},
      {id:"search", name:"def search_appointment()", conceptIds:["list","input","ifcond"],
       code:`def search_appointment():
    search_name = input("Enter patient name to search: ")
    found = False
    for appt in appointments:
        if appt['name'].lower() == search_name.lower():
            print(f"Found: {appt['name']} with "
                  f"{appt['doctor']} on "
                  f"{appt['date']} at {appt['time']}")
            found = True
    if not found:
        print("No appointment found.\\n")`},
      {id:"delete", name:"def delete_appointment()", conceptIds:["list","input","try","pop"],
       code:`def delete_appointment():
    view_appointments()
    try:
        index = int(input(
            "Enter appointment number to delete: "
        )) - 1
        if 0 <= index < len(appointments):
            removed = appointments.pop(index)
            print(f"Deleted: {removed['name']}\\n")
        else:
            print("Invalid number.\\n")
    except:
        print("Invalid input.\\n")`},
      {id:"menu",   name:"def menu()",               conceptIds:["loop","ifcond","menu","input"],
       code:`appointments = []

def menu():
    while True:
        print("====== Appointment Booking System ======")
        print("1. Add Appointment")
        print("2. View Appointments")
        print("3. Search Appointment")
        print("4. Delete Appointment")
        print("5. Exit")
        choice = input("Enter your choice: ")
        if choice == '1':
            add_appointment()
        elif choice == '2':
            view_appointments()
        elif choice == '3':
            search_appointment()
        elif choice == '4':
            delete_appointment()
        elif choice == '5':
            print("Exiting system. Goodbye!")
            break
        else:
            print("Invalid choice. Try again.\\n")

menu()`},
    ],
  },
  {
    id: 2, title: "Support Ticket", exNo: "Ex. No: 6",
    aim: "To develop a complaint or support ticket system where users can raise issues, track their status, and receive responses from administrators.",
    algorithm: ["Start the program.","Create a list to store tickets.","Display menu options.","Allow user to create a ticket.","View and update ticket details.","Repeat until exit option is selected.","Stop the program."],
    concepts: [
      {id:"list",   label:"List",          desc:"tickets = []  stores all ticket dicts"},
      {id:"dict",   label:"Dictionary",    desc:"Each ticket has name, issue, status, response"},
      {id:"input",  label:"input variable",desc:"Captures name, issue, response, status"},
      {id:"append", label:"append",        desc:"tickets.append(ticket)"},
      {id:"enum",   label:"enumerate",     desc:"enumerate(tickets, start=1) for display"},
      {id:"loop",   label:"Loop",          desc:"while True in menu() until Exit"},
      {id:"ifcond", label:"if Condition",  desc:"if/elif routes menu choices"},
      {id:"try",    label:"try-except",    desc:"Handles invalid index for update"},
      {id:"menu",   label:"Menu",          desc:"menu() drives all ticket operations"},
    ],
    functions: [
      {id:"create", name:"def create_ticket()", conceptIds:["list","dict","input","append"],
       code:`def create_ticket():
    name  = input("Enter your name: ")
    issue = input("Enter your issue: ")
    ticket = {
        "name":     name,
        "issue":    issue,
        "status":   "Open",
        "response": "No response yet"
    }
    tickets.append(ticket)
    print("Ticket created successfully!")`},
      {id:"view",   name:"def view_tickets()",  conceptIds:["list","enum"],
       code:`def view_tickets():
    if not tickets:
        print("No tickets found.")
        return
    print("All Tickets:")
    for i, t in enumerate(tickets, start=1):
        print(f"{i}. {t['name']} - {t['issue']}")
        print(f"   Status:   {t['status']}")
        print(f"   Response: {t['response']}")`},
      {id:"update", name:"def update_ticket()", conceptIds:["list","dict","input","try","ifcond"],
       code:`def update_ticket():
    view_tickets()
    try:
        index = int(input(
            "Enter ticket number to update: "
        )) - 1
        if 0 <= index < len(tickets):
            response = input("Enter response: ")
            status   = input(
                "Enter status (Open/In Progress/Resolved): "
            )
            tickets[index]["response"] = response
            tickets[index]["status"]   = status
            print("Ticket updated successfully!")
        else:
            print("Invalid ticket number.")
    except:
        print("Invalid input.")`},
      {id:"menu",   name:"def menu()",          conceptIds:["loop","ifcond","menu","input"],
       code:`tickets = []

def menu():
    while True:
        print("====== Support Ticket System ======")
        print("1. Create Ticket")
        print("2. View Tickets")
        print("3. Update Ticket (Admin)")
        print("4. Exit")
        choice = input("Enter your choice: ")
        if choice == '1':
            create_ticket()
        elif choice == '2':
            view_tickets()
        elif choice == '3':
            update_ticket()
        elif choice == '4':
            print("Exiting... Goodbye!")
            break
        else:
            print("Invalid choice.")

menu()`},
    ],
  },
  {
    id: 3, title: "Library Management", exNo: "Ex. No: 7",
    aim: "To develop a library management application for searching, reserving, borrowing, and returning books, with inventory tracking for admins.",
    algorithm: ["Start the program.","Create lists for library and borrowed books.","Display menu options.","Add and search books in the library.","Borrow and return books.","Repeat the process until exit.","Stop the program."],
    concepts: [
      {id:"list",     label:"List",           desc:"library = [] and borrowed_books = []"},
      {id:"dict",     label:"Dictionary",     desc:"Each book: title, author, quantity"},
      {id:"input",    label:"input variable", desc:"Captures title, author, quantity, name"},
      {id:"append",   label:"append",         desc:"library.append(book); borrowed_books.append()"},
      {id:"enum",     label:"enumerate",      desc:"enumerate(library, start=1) for book list"},
      {id:"loop",     label:"Loop",           desc:"while True in menu() until Exit"},
      {id:"ifcond",   label:"if Condition",   desc:"if/elif for menu choices & availability check"},
      {id:"try",      label:"try-except",     desc:"Handles non-integer input for book selection"},
      {id:"search",   label:"keyword search", desc:"keyword in book['title'].lower()"},
      {id:"quantity", label:"quantity track", desc:"quantity -= 1 on borrow; += 1 on return"},
      {id:"menu",     label:"Menu",           desc:"menu() routes all 6 library operations"},
    ],
    functions: [
      {id:"add",    name:"def add_book()",    conceptIds:["list","dict","input","append"],
       code:`def add_book():
    title    = input("Enter book title: ")
    author   = input("Enter author: ")
    quantity = int(input("Enter quantity: "))
    library.append({
        "title":    title,
        "author":   author,
        "quantity": quantity
    })
    print("Book added successfully!")`},
      {id:"view",   name:"def view_books()",  conceptIds:["list","enum"],
       code:`def view_books():
    if not library:
        print("No books available.")
        return
    print("Library Inventory:")
    for i, book in enumerate(library, start=1):
        print(f"{i}. {book['title']} by {book['author']}"
              f" (Available: {book['quantity']})")
    print()`},
      {id:"search", name:"def search_book()", conceptIds:["list","search","input","ifcond"],
       code:`def search_book():
    keyword = input(
        "Enter book title to search: "
    ).lower()
    found = False
    for book in library:
        if keyword in book['title'].lower():
            print(f"Found: {book['title']} by "
                  f"{book['author']} "
                  f"(Available: {book['quantity']})")
            found = True
    if not found:
        print("Book not found.")`},
      {id:"borrow", name:"def borrow_book()", conceptIds:["list","dict","input","append","quantity","try","ifcond"],
       code:`def borrow_book():
    view_books()
    try:
        choice = int(input(
            "Enter book number to borrow: "
        )) - 1
        if 0 <= choice < len(library):
            if library[choice]["quantity"] > 0:
                name = input("Enter your name: ")
                library[choice]["quantity"] -= 1
                borrowed_books.append({
                    "user":  name,
                    "title": library[choice]["title"]
                })
                print("Book borrowed successfully!")
            else:
                print("Book not available.")
        else:
            print("Invalid choice.")
    except:
        print("Invalid input.")`},
      {id:"return", name:"def return_book()", conceptIds:["list","input","quantity","search","ifcond"],
       code:`def return_book():
    name  = input("Enter your name: ")
    title = input("Enter book title to return: ")
    for record in borrowed_books:
        if (record["user"] == name and
                record["title"].lower() == title.lower()):
            borrowed_books.remove(record)
            for book in library:
                if book["title"].lower() == title.lower():
                    book["quantity"] += 1
            print("Book returned successfully!")
            return
    print("Record not found.")`},
      {id:"menu",   name:"def menu()",        conceptIds:["loop","ifcond","menu","input"],
       code:`library = []
borrowed_books = []

def menu():
    while True:
        print("====== Library Management System ======")
        print("1. Add Book (Admin)")
        print("2. View Books")
        print("3. Search Book")
        print("4. Borrow Book")
        print("5. Return Book")
        print("6. Exit")
        choice = input("Enter your choice: ")
        if choice == '1': add_book()
        elif choice == '2': view_books()
        elif choice == '3': search_book()
        elif choice == '4': borrow_book()
        elif choice == '5': return_book()
        elif choice == '6':
            print("Exiting... Goodbye!")
            break
        else:
            print("Invalid choice.")

menu()`},
    ],
  },
  {
    id: 4, title: "Donation Platform", exNo: "Ex. No: 5",
    aim: "To develop a donation platform where users can create campaigns, donate to causes, and view donor lists with progress tracking.",
    algorithm: ["Start the program.","Create campaigns list.","Allow user to create a campaign with a goal.","Enable donations to selected campaigns.","Track collected amount and donor list.","Repeat until exit option is selected.","Stop the program."],
    concepts: [
      {id:"list",    label:"List",          desc:"campaigns = [] stores all campaign dicts"},
      {id:"dict",    label:"Dictionary",    desc:"Campaign: name, goal, collected, donors"},
      {id:"input",   label:"input variable",desc:"Captures campaign name, goal, donor, amount"},
      {id:"append",  label:"append",        desc:"campaigns.append(campaign); donors.append()"},
      {id:"float",   label:"float()",       desc:"float(input()) for goal and amount values"},
      {id:"formula", label:"formula",       desc:"progress = (collected / goal) * 100"},
      {id:"loop",    label:"Loop",          desc:"while True in menu() until Exit"},
      {id:"ifcond",  label:"if Condition",  desc:"Validates index range and amount > 0"},
      {id:"try",     label:"try-except",    desc:"ValueError for non-numeric goal/amount"},
      {id:"enum",    label:"enumerate",     desc:"enumerate(campaigns, start=1) for list"},
      {id:"main",    label:"__main__",      desc:"if __name__ == '__main__': guards entry"},
      {id:"menu",    label:"Menu",          desc:"menu() routes all 4 platform actions"},
    ],
    functions: [
      {id:"create", name:"def create_campaign()", conceptIds:["list","dict","input","float","append","try"],
       code:`def create_campaign():
    name = input("Enter campaign name: ")
    try:
        goal = float(input("Enter funding goal: "))
        campaign = {
            "name":      name,
            "goal":      goal,
            "collected": 0.0,
            "donors":    []
        }
        campaigns.append(campaign)
        print("Campaign created successfully!\\n")
    except ValueError:
        print("Invalid goal amount. Enter a number.\\n")`},
      {id:"viewc",  name:"def view_campaigns()",  conceptIds:["list","enum","formula","ifcond"],
       code:`def view_campaigns():
    if not campaigns:
        print("No campaigns available.\\n")
        return
    print("\\n--- Current Campaigns ---")
    for i, c in enumerate(campaigns, start=1):
        progress = (
            (c["collected"] / c["goal"]) * 100
            if c["goal"] > 0 else 0
        )
        print(f"{i}. {c['name']}")
        print(f"   Goal: \${c['goal']:.2f} | "
              f"Collected: \${c['collected']:.2f} "
              f"({progress:.2f}%)\\n")`},
      {id:"donate", name:"def donate()",           conceptIds:["list","dict","input","float","append","try","ifcond"],
       code:`def donate():
    view_campaigns()
    if not campaigns:
        return
    try:
        choice = int(input(
            "Enter campaign number to donate: "
        )) - 1
        if 0 <= choice < len(campaigns):
            donor  = input("Enter your name: ")
            amount = float(input("Enter donation amount: "))
            if amount <= 0:
                print("Donation must be > zero.\\n")
                return
            campaigns[choice]["collected"] += amount
            campaigns[choice]["donors"].append({
                "name": donor, "amount": amount
            })
            print(f"Thank you, {donor}! Donation done!\\n")
        else:
            print("Invalid choice.\\n")
    except ValueError:
        print("Invalid input.\\n")`},
      {id:"viewd",  name:"def view_donors()",      conceptIds:["list","dict","try","ifcond"],
       code:`def view_donors():
    view_campaigns()
    if not campaigns:
        return
    try:
        choice = int(input(
            "Enter campaign number to view donors: "
        )) - 1
        if 0 <= choice < len(campaigns):
            donors = campaigns[choice]["donors"]
            if not donors:
                print("No donors yet.\\n")
                return
            print(f"\\nDonors for '{campaigns[choice]['name']}':")
            for d in donors:
                print(f"- {d['name']} donated \${d['amount']:.2f}")
            print()
        else:
            print("Invalid choice.\\n")
    except ValueError:
        print("Invalid input.\\n")`},
      {id:"menu",   name:"def menu()",             conceptIds:["loop","ifcond","menu","main","input"],
       code:`campaigns = []

def menu():
    while True:
        print("====== Donation Platform ======")
        print("1. Create Campaign")
        print("2. View Campaigns")
        print("3. Donate")
        print("4. View Donors")
        print("5. Exit")
        choice = input("Enter your choice (1-5): ")
        if choice == '1': create_campaign()
        elif choice == '2': view_campaigns()
        elif choice == '3': donate()
        elif choice == '4': view_donors()
        elif choice == '5':
            print("Exiting... Goodbye!")
            break
        else:
            print("Invalid choice.\\n")

if __name__ == "__main__":
    menu()`},
    ],
  },
  {
    id: 5, title: "Learning Management", exNo: "Ex. No: 3",
    aim: "To develop a learning management system where instructors can upload courses and students can enroll, access content, and take quizzes.",
    algorithm: ["Start the program.","Create Instructor and Course.","Add course content (lessons).","Add quiz questions and answers.","Create Student and enroll in course.","Student views content and takes quiz.","Stop the program."],
    concepts: [
      {id:"class",   label:"class",         desc:"Course, Instructor, Student are OOP classes"},
      {id:"init",    label:"__init__",       desc:"Constructor sets up instance attributes"},
      {id:"self",    label:"self",           desc:"self refers to the current instance"},
      {id:"list",    label:"List",           desc:"content = [] stores lessons; courses = []"},
      {id:"dict",    label:"Dictionary",     desc:"quiz = {} maps question → answer"},
      {id:"method",  label:"method",         desc:"Instance methods: add_content, enroll, take_quiz"},
      {id:"append",  label:"append",         desc:"content.append(lesson); courses.append(course)"},
      {id:"loop",    label:"Loop",           desc:"for loop iterates lessons and quiz items"},
      {id:"input",   label:"input variable", desc:"input() for student quiz answers"},
      {id:"fstring", label:"f-string",       desc:"f'{score}/{len(course.quiz)}' for results"},
      {id:"return",  label:"return",         desc:"create_course() returns the new Course object"},
    ],
    functions: [
      {id:"course",     name:"class Course",        conceptIds:["class","init","self","list","dict","method","append"],
       code:`class Course:
    def __init__(self, title, instructor):
        self.title      = title
        self.instructor = instructor
        self.content    = []   # list of lessons
        self.quiz       = {}   # question -> answer

    def add_content(self, lesson):
        self.content.append(lesson)

    def add_quiz_question(self, question, answer):
        self.quiz[question] = answer`},
      {id:"instructor", name:"class Instructor",    conceptIds:["class","init","self","list","append","return","method"],
       code:`class Instructor:
    def __init__(self, name):
        self.name    = name
        self.courses = []

    def create_course(self, title):
        course = Course(title, self.name)
        self.courses.append(course)
        return course`},
      {id:"student",    name:"class Student",       conceptIds:["class","init","self","list","append","loop","input","fstring","method"],
       code:`class Student:
    def __init__(self, name):
        self.name             = name
        self.enrolled_courses = []

    def enroll(self, course):
        self.enrolled_courses.append(course)
        print(f"{self.name} enrolled in {course.title}")

    def view_content(self, course):
        print(f"Course Content for {course.title}")
        for i, lesson in enumerate(course.content, 1):
            print(f"  {i}. {lesson}")

    def take_quiz(self, course):
        print(f"\\nQuiz for {course.title}")
        score = 0
        for question, answer in course.quiz.items():
            user_answer = input(question + " ")
            if user_answer.lower() == answer.lower():
                score += 1
        print(f"Your score: {score}/{len(course.quiz)}")`},
      {id:"main",       name:"# Main — run program", conceptIds:["class","method","append","fstring"],
       code:`# --- Create instructor and course ---
instructor    = Instructor("Alice")
python_course = instructor.create_course("Python Basics")

# --- Add lessons ---
python_course.add_content("Introduction to Python")
python_course.add_content("Variables and Data Types")
python_course.add_content("Loops and Conditions")

# --- Add quiz questions ---
python_course.add_quiz_question(
    "What keyword defines a function?", "def"
)
python_course.add_quiz_question(
    "Which loop repeats a fixed number of times?", "for"
)

# --- Student actions ---
student = Student("Bob")
student.enroll(python_course)
student.view_content(python_course)
student.take_quiz(python_course)`},
    ],
  },
];

const C = {
  bg:"#0d1117",surf:"#161b22",panel:"#1c2128",border:"#30363d",
  accent:"#58a6ff",accentDim:"#162032",
  green:"#3fb950",greenDim:"#0f2119",
  amber:"#d29922",amberDim:"#271e09",
  purple:"#bc8cff",purpleDim:"#231535",
  coral:"#ff7b72",coralDim:"#2a1009",
  text:"#e6edf3",muted:"#8b949e",subtle:"#6e7681",tag:"#21262d",
};

const KW="#ff7b72",STR="#a5d6ff",FN="#d2a8ff",NUM="#f0883e",CMT="#6e7681";
const BUILTINS=new Set(["print","input","int","float","len","enumerate","append","pop","remove","lower","items","format","str"]);
const KEYWORDS=new Set(["def","class","if","else","elif","return","while","True","False","for","in","not","and","or","break","try","except","import","from","self","None","__init__","__name__","__main__"]);

function highlight(code) {
  return code.split("\n").map((line, li) => {
    const spans=[]; let i=0;
    while(i<line.length){
      if(line[i]==="#"){spans.push(<span key={i} style={{color:CMT}}>{line.slice(i)}</span>);break;}
      if(line[i]==='"'||line[i]==="'"){
        const q=line[i];let j=i+1;
        while(j<line.length&&line[j]!==q)j++;
        spans.push(<span key={i} style={{color:STR}}>{line.slice(i,j+1)}</span>);
        i=j+1;continue;
      }
      const w=line.slice(i).match(/^[a-zA-Z_][\w]*/);
      if(w){
        const wd=w[0];
        const col=KEYWORDS.has(wd)?KW:BUILTINS.has(wd)?FN:line[i+wd.length]==="("?"#79c0ff":null;
        spans.push(<span key={i} style={col?{color:col}:{}}>{wd}</span>);
        i+=wd.length;continue;
      }
      const n=line.slice(i).match(/^\d+\.?\d*/);
      if(n){spans.push(<span key={i} style={{color:NUM}}>{n[0]}</span>);i+=n[0].length;continue;}
      spans.push(<span key={i}>{line[i]}</span>);i++;
    }
    return(
      <div key={li} style={{display:"flex",minHeight:20}}>
        <span style={{color:C.subtle,fontSize:11,minWidth:30,paddingRight:10,userSelect:"none",textAlign:"right",paddingTop:1,flexShrink:0}}>{li+1}</span>
        <span style={{flex:1,wordBreak:"break-word"}}>{spans}</span>
      </div>
    );
  });
}

const conceptColor=(id)=>{
  if(["list","append","pop","quantity"].includes(id))return{fg:C.accent,bg:C.accentDim};
  if(["dict","return","self","float"].includes(id))  return{fg:C.purple,bg:C.purpleDim};
  if(["loop","enum","search","formula"].includes(id)) return{fg:C.green,bg:C.greenDim};
  if(["try","main","ifcond","__main__"].includes(id)) return{fg:C.amber,bg:C.amberDim};
  if(["class","init","method","fstring"].includes(id))return{fg:C.coral,bg:C.coralDim};
  return{fg:C.muted,bg:C.tag};
};

const ColHeader=({dot,label})=>(
  <div style={{padding:"10px 14px",fontSize:10,letterSpacing:".1em",textTransform:"uppercase",
    color:C.muted,borderBottom:`1px solid ${C.border}`,background:C.surf,
    display:"flex",alignItems:"center",gap:6,flexShrink:0}}>
    <div style={{width:7,height:7,borderRadius:"50%",background:dot}}/>
    {label}
  </div>
);

export default function App(){
  const[prog,setProg]=useState(PROGRAMS[0]);
  const[conc,setConc]=useState(null);
  const[fn,setFn]=useState(null);
  const[step,setStep]=useState(0);
  const[infoMode,setInfoMode]=useState(false);
  const[mobile,setMobile]=useState(false);

  useEffect(()=>{
    const check=()=>setMobile(window.innerWidth<768);
    check();
    window.addEventListener("resize",check);
    return()=>window.removeEventListener("resize",check);
  },[]);

  const selectProg=(p)=>{setProg(p);setConc(null);setFn(null);setStep(1);};
  const selectConc=(c)=>{setConc(conc?.id===c.id?null:c);setFn(null);if(mobile)setStep(2);};
  const selectFn=(f)=>{setFn(f);if(mobile)setStep(3);};
  const filteredFns=conc?prog.functions.filter(f=>f.conceptIds.includes(conc.id)):prog.functions;

  const ProgramList=({onSelect})=>(
    <div style={{overflowY:"auto",flex:1}}>
      {PROGRAMS.map(p=>(
        <div key={p.id} style={{padding:"11px 16px",cursor:"pointer",
          background:prog.id===p.id?C.accentDim:"transparent",
          borderLeft:`2px solid ${prog.id===p.id?C.accent:"transparent"}`,
          transition:"all .12s"}}
          onClick={()=>{selectProg(p);onSelect&&onSelect();}}>
          <div style={{fontSize:12,color:prog.id===p.id?C.accent:C.text,fontWeight:prog.id===p.id?600:400}}>{p.title}</div>
          <div style={{fontSize:10,color:C.muted,marginTop:2}}>{p.exNo}</div>
        </div>
      ))}
    </div>
  );

  const ConceptsList=()=>(
    <div style={{overflowY:"auto",flex:1,paddingBottom:8}}>
      <div style={{margin:"8px 10px",padding:"7px 10px",borderRadius:6,fontSize:12,cursor:"pointer",
        background:!conc?C.accentDim:C.tag,color:!conc?C.accent:C.muted,
        border:`1px solid ${!conc?C.accent+"50":C.border}`,transition:"all .12s"}}
        onClick={()=>{setConc(null);setFn(null);}}>All concepts</div>
      {prog.concepts.map(c=>{
        const col=conceptColor(c.id);const active=conc?.id===c.id;
        return(
          <div key={c.id} style={{margin:"4px 10px",padding:"7px 10px",borderRadius:6,fontSize:12,
            cursor:"pointer",background:active?col.bg:C.tag,color:active?col.fg:C.text,
            border:`1px solid ${active?col.fg+"50":C.border}`,transition:"all .12s",lineHeight:1.5}}
            onClick={()=>selectConc(c)}>
            <div>{c.label}</div>
            {active&&<div style={{fontSize:10,color:col.fg,opacity:.8,marginTop:3}}>{c.desc}</div>}
          </div>
        );
      })}
    </div>
  );

  const FunctionsList=()=>(
    <div style={{overflowY:"auto",flex:1,paddingBottom:8}}>
      {filteredFns.length===0
        ?<div style={{padding:14,fontSize:11,color:C.muted}}>No functions use this concept</div>
        :filteredFns.map(f=>{
          const active=fn?.id===f.id;
          return(
            <div key={f.id} style={{margin:"4px 10px",padding:"8px 10px",borderRadius:6,fontSize:12,
              cursor:"pointer",background:active?C.amberDim:C.tag,color:active?C.amber:C.text,
              border:`1px solid ${active?C.amber+"50":C.border}`,transition:"all .12s"}}
              onClick={()=>selectFn(f)}>{f.name}</div>
          );
        })
      }
    </div>
  );

  const CodeView=()=>(
    fn
    ?<div style={{padding:"18px 20px",overflowY:"auto",flex:1}}>
       <pre style={{fontFamily:"'JetBrains Mono','Fira Code',monospace",fontSize:12,lineHeight:1.8,
         margin:0,whiteSpace:"pre-wrap",wordBreak:"break-word"}}>
         {highlight(fn.code)}
       </pre>
     </div>
    :<div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",
        justifyContent:"center",gap:8,color:C.muted,fontSize:12,padding:24,textAlign:"center"}}>
       <div style={{fontSize:36,fontFamily:"monospace",color:C.subtle,lineHeight:1}}>{"{ }"}</div>
       <div style={{color:C.text,fontSize:13,marginTop:4}}>Select a function</div>
       <div>Click any function to view its code</div>
     </div>
  );

  const InfoView=()=>(
    <div style={{overflowY:"auto",flex:1,padding:20,display:"flex",flexDirection:"column",gap:14}}>
      <div style={{fontSize:14,fontWeight:600,color:C.accent}}>{prog.exNo} — {prog.title}</div>
      <div style={{background:C.panel,border:`1px solid ${C.border}`,borderRadius:8,padding:"14px 16px"}}>
        <div style={{fontSize:10,letterSpacing:".1em",textTransform:"uppercase",color:C.muted,marginBottom:8}}>Aim</div>
        <div style={{fontSize:12,color:C.text,lineHeight:1.7}}>{prog.aim}</div>
      </div>
      {prog.algorithm.length>0&&(
        <div style={{background:C.panel,border:`1px solid ${C.border}`,borderRadius:8,padding:"14px 16px"}}>
          <div style={{fontSize:10,letterSpacing:".1em",textTransform:"uppercase",color:C.muted,marginBottom:10}}>Algorithm</div>
          {prog.algorithm.map((s,i)=>(
            <div key={i} style={{display:"flex",gap:10,marginBottom:8,alignItems:"flex-start"}}>
              <span style={{fontSize:10,color:C.accent,background:C.accentDim,borderRadius:4,
                padding:"2px 6px",flexShrink:0,marginTop:1}}>Step {i+1}</span>
              <span style={{fontSize:12,color:C.text,lineHeight:1.6}}>{s}</span>
            </div>
          ))}
        </div>
      )}
      <div style={{background:C.panel,border:`1px solid ${C.border}`,borderRadius:8,padding:"14px 16px"}}>
        <div style={{fontSize:10,letterSpacing:".1em",textTransform:"uppercase",color:C.muted,marginBottom:10}}>Key Concepts</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
          {prog.concepts.map(c=>{
            const col=conceptColor(c.id);
            return<span key={c.id} style={{fontSize:11,padding:"3px 10px",borderRadius:6,
              background:col.bg,color:col.fg,border:`1px solid ${col.fg}40`}}>{c.label}</span>;
          })}
        </div>
      </div>
    </div>
  );

  /* ───────── MOBILE ───────── */
  if(mobile){
    const tabs=[
      {label:"Programs",dot:C.accent},
      {label:"Concepts",dot:C.purple},
      {label:"Functions",dot:C.amber},
      {label:"Code",dot:C.green},
    ];
    return(
      <div style={{display:"flex",flexDirection:"column",height:"100vh",background:C.bg,
        fontFamily:"'JetBrains Mono','Fira Code',monospace",color:C.text}}>
        {/* Header */}
        <div style={{background:C.surf,borderBottom:`1px solid ${C.border}`,flexShrink:0}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 14px 0"}}>
            <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap",flex:1,minWidth:0}}>
              {[{label:"Programs",s:0},...(step>=1?[{label:prog.title,s:1}]:[]),(step>=2&&!infoMode)?{label:conc?conc.label:"Concepts",s:2}:null,(step>=3&&!infoMode)?{label:fn?fn.name.replace("def ","def ").slice(0,16):"Code",s:3}:null].filter(Boolean).map((b,i,arr)=>(
                <span key={i} style={{display:"flex",alignItems:"center",gap:4}}>
                  {i>0&&<span style={{color:C.subtle,fontSize:11}}>›</span>}
                  <span style={{fontSize:11,color:i===arr.length-1?C.accent:C.muted,
                    cursor:"pointer",padding:"2px 4px",whiteSpace:"nowrap"}}
                    onClick={()=>{setStep(b.s);if(b.s<2)setInfoMode(false);}}>{b.label}</span>
                </span>
              ))}
            </div>
            <div style={{display:"flex",gap:4,flexShrink:0}}>
              {[["⊞",false],["☰",true]].map(([ic,im])=>(
                <div key={ic} style={{width:30,height:30,borderRadius:6,display:"flex",alignItems:"center",
                  justifyContent:"center",cursor:"pointer",fontSize:14,
                  background:infoMode===im?C.accentDim:"transparent",color:infoMode===im?C.accent:C.muted,
                  border:`1px solid ${infoMode===im?C.accent+"40":"transparent"}`}}
                  onClick={()=>setInfoMode(im)}>{ic}</div>
              ))}
            </div>
          </div>
          {!infoMode&&(
            <div style={{display:"flex",padding:"6px 8px 0"}}>
              {tabs.map((t,i)=>(
                <div key={t.label} style={{flex:1,padding:"6px 2px",textAlign:"center",cursor:"pointer",
                  borderBottom:`2px solid ${step===i?t.dot:"transparent"}`,
                  color:step===i?t.dot:C.muted,fontSize:10,letterSpacing:".04em",
                  transition:"all .12s"}}
                  onClick={()=>setStep(i)}>{t.label}</div>
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div style={{flex:1,overflow:"hidden",display:"flex",flexDirection:"column"}}>
          {infoMode?<InfoView/>:(
            <>
              {step===0&&<><ColHeader dot={C.accent} label="list of programs"/><ProgramList onSelect={()=>setStep(1)}/></>}
              {step===1&&<><ColHeader dot={C.purple} label="Concepts"/><ConceptsList/></>}
              {step===2&&<><ColHeader dot={C.amber} label={conc?`${conc.label} functions`:"All functions"}/><FunctionsList/></>}
              {step===3&&<><ColHeader dot={C.green} label={fn?fn.name:"Code viewer"}/><CodeView/></>}
            </>
          )}
        </div>
      </div>
    );
  }

  /* ───────── DESKTOP ───────── */
  return(
    <div style={{display:"flex",height:"100vh",background:C.bg,
      fontFamily:"'JetBrains Mono','Fira Code',monospace",color:C.text,overflow:"hidden"}}>
      {/* Icon strip */}
      <div style={{width:48,background:C.surf,borderRight:`1px solid ${C.border}`,
        display:"flex",flexDirection:"column",alignItems:"center",paddingTop:14,gap:8,flexShrink:0}}>
        {[["⊞","Explorer",false],["☰","Info",true]].map(([ic,tt,im])=>(
          <div key={ic} title={tt} style={{width:34,height:34,borderRadius:8,display:"flex",
            alignItems:"center",justifyContent:"center",cursor:"pointer",fontSize:15,
            background:infoMode===im?C.accentDim:"transparent",color:infoMode===im?C.accent:C.muted,
            border:`1px solid ${infoMode===im?C.accent+"40":"transparent"}`,transition:"all .12s"}}
            onClick={()=>setInfoMode(im)}>{ic}</div>
        ))}
      </div>

      {/* Program sidebar */}
      <div style={{width:190,background:C.surf,borderRight:`1px solid ${C.border}`,
        display:"flex",flexDirection:"column",flexShrink:0}}>
        <div style={{padding:"12px 14px 8px",fontSize:10,letterSpacing:".12em",color:C.muted,
          textTransform:"uppercase",borderBottom:`1px solid ${C.border}`}}>list of programs</div>
        <ProgramList/>
      </div>

      {/* Main area */}
      {infoMode
        ?<div style={{flex:1,overflow:"hidden",display:"flex",flexDirection:"column"}}><InfoView/></div>
        :<div style={{flex:1,display:"flex",overflow:"hidden"}}>
           {/* Concepts */}
           <div style={{width:175,borderRight:`1px solid ${C.border}`,display:"flex",flexDirection:"column",overflow:"hidden"}}>
             <ColHeader dot={C.purple} label="Concepts"/>
             <ConceptsList/>
           </div>
           {/* Functions */}
           <div style={{width:215,borderRight:`1px solid ${C.border}`,display:"flex",flexDirection:"column",overflow:"hidden"}}>
             <ColHeader dot={C.amber} label={conc?`${conc.label} fns`:"All functions"}/>
             <FunctionsList/>
           </div>
           {/* Code */}
           <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",minWidth:0}}>
             <div style={{padding:"10px 16px",fontSize:10,letterSpacing:".1em",textTransform:"uppercase",
               color:C.muted,borderBottom:`1px solid ${C.border}`,background:C.surf,
               display:"flex",alignItems:"center",gap:8,flexShrink:0}}>
               <div style={{width:7,height:7,borderRadius:"50%",background:C.green}}/>
               {fn?fn.name:"Code viewer"}
               {fn&&<span style={{fontSize:10,padding:"2px 8px",borderRadius:10,
                 background:C.greenDim,color:C.green,border:`1px solid ${C.green}30`}}>Python</span>}
             </div>
             <CodeView/>
           </div>
         </div>
      }
    </div>
  );
}
