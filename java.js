let appliedList =[];
let interviewList =[];
let rejectedList =[];
let totalsList ='all';



let total = document.getElementById('total')
let totals = document.getElementById('totalss')
let applied = document.getElementById('applied')
let interview = document.getElementById('interview')
let rejected = document.getElementById('rejected')


    //   Button Toggling 

const allBtn = document.getElementById('all-btn')
const appliedBtn = document.getElementById('applied-btn')
const interviewBtn = document.getElementById('interview-btn')
const rejectedBtn = document.getElementById('rejected-btn')





    //    allcard 

const allcardSection = document.getElementById('allcards') 
const p = document.getElementById('allcards')
const mainContainer = document.querySelector('main')
const filteredSection = document.getElementById('filtered-section')

                // calculateCount function 

function calculateCount(){
    total.innerText = allcardSection.children.length // ai count ta fixed 8 
    totals.innerText = p.children.length 
    // count 0 1 2 3  4....... hobay
    applied.innerText = appliedList.length
    interview.innerText = interviewList.length
    rejected.innerText = rejectedList.length
}
calculateCount()


            //  Button Toggling function 

function toggleStyle(id){
    // remove 
    allBtn.classList.remove('bg-black','text-white')
    appliedBtn.classList.remove('bg-black','text-white')
    interviewBtn.classList.remove('bg-black','text-white')
    rejectedBtn.classList.remove('bg-black','text-white')

        // add 
    allBtn.classList.add('bg-gray-300','text-black')
    appliedBtn.classList.add('bg-gray-300','text-black')
    interviewBtn.classList.add('bg-gray-300','text-black')
    rejectedBtn.classList.add('bg-gray-300','text-black')


            // remove  /  add 
    const selected = document.getElementById(id)
    totalsList = id
    // console.log(selected);
    selected.classList.remove('bg-gray-300','text-black')
    selected.classList.add('bg-black', 'text-white')
    
    if(id == 'applied-btn'){
        allcardSection.classList.add('hidden');
        filteredSection.classList.remove('hidden');
    }else if (id == 'all-btn'){
        allcardSection.classList.remove('hidden');
        filteredSection.classList.add('hidden');
    }else if(id == 'interview-btn'){
        allcardSection.classList.add('hidden');
        filteredSection.classList.remove('hidden');
    }else if(id == 'rejected-btn'){
        allcardSection.classList.add('hidden');
        filteredSection.classList.remove('hidden');     
    }

    


}



mainContainer.addEventListener('click',function(event){
   if (event.target.classList.contains('applied-btn')){
    const parenNode = event.target.parentNode.parentNode;
    const plantName = parenNode.querySelector('.plantName').innerText
    const litinName = parenNode.querySelector('.litinName').innerText
    const remote = parenNode.querySelector('.remote').innerText
    const time = parenNode.querySelector('.time').innerText
    const salary = parenNode.querySelector('.salary').innerText
    const not = parenNode.querySelector('.not').innerText
    const notes = parenNode.querySelector('.notes').innerText

    parenNode.querySelector('.not').innerText = 'Applied'


    const cardInfo = {
        plantName,
        litinName, 
        remote, 
        time, 
        salary, 
        not, 
        notes
    }
//  console.log(cardInfo);

    const plantExist =  appliedList.find(item => item.plantName == cardInfo.plantName)
   
    if( !plantExist){
        appliedList.push(cardInfo)
    }
    rejectedList = rejectedList.filter(item=> item.plantName !==cardInfo.plantName)


    calculateCount()

    renderApplied ()

   }else if (event.target.classList.contains('interview-btn')){
    const parenNode = event.target.parentNode.parentNode;
    const plantName = parenNode.querySelector('.plantName').innerText
    const litinName = parenNode.querySelector('.litinName').innerText
    const remote = parenNode.querySelector('.remote').innerText
    const time = parenNode.querySelector('.time').innerText
    const salary = parenNode.querySelector('.salary').innerText
    const not = parenNode.querySelector('.not').innerText
    const notes = parenNode.querySelector('.notes').innerText

    parenNode.querySelector('.not').innerText = 'interview'


    const cardInfo = {
        plantName,
        litinName, 
        remote, 
        time, 
        salary, 
        not, 
        notes
    }
//  console.log(cardInfo);

    const plantExist =  interviewList.find(item => item.plantName == cardInfo.plantName)
   
    if( !plantExist){
        interviewList.push(cardInfo)
    }

    appliedList = rejectedList.filter(item=> item.plantName !==cardInfo.plantName)

    
    if(totalsList == 'rejected-btn'){
        totalsList();
    }


    calculateCount()

    renderApplied ()

   }else if (event.target.classList.contains('rejected-btn')){
    const parenNode = event.target.parentNode.parentNode;
    const plantName = parenNode.querySelector('.plantName').innerText
    const litinName = parenNode.querySelector('.litinName').innerText
    const remote = parenNode.querySelector('.remote').innerText
    const time = parenNode.querySelector('.time').innerText
    const salary = parenNode.querySelector('.salary').innerText
    const not = parenNode.querySelector('.not').innerText
    const notes = parenNode.querySelector('.notes').innerText

    parenNode.querySelector('.not').innerText = 'rejected'


    const cardInfo = {
        plantName,
        litinName, 
        remote, 
        time, 
        salary, 
        not, 
        notes
    }
//  console.log(cardInfo);

    const plantExist =  rejectedList.find(item => item.plantName == cardInfo.plantName)
   
    if( !plantExist){
        rejectedList.push(cardInfo)
    }
    interviewList = rejectedList.filter(item=> item.plantName !==cardInfo.plantName)

    if(totalsList == 'interview-btn'){
        totalsList();
    }



    calculateCount()

    renderApplied ()

   }
})




function renderApplied (){
    filteredSection.innerHTML = ''

    for (let applied of appliedList){
        console.log(applied)
        let div = document.createElement('div')
        div.className = 'car  flex justify-baseline  rounded-xl mt-2  bg-gray-200'
        div.innerHTML =`
        <div class="space-y-6 p-6">
                    <div class="">
                        <h4 class="plantName font-bold text-xl">${applied.plantName}</h4>
                        <p class="litinName text-[#64748B]">React Native Developer</p>
                        <div class="pt-3">
                            <div class=" flex gap-2 text-[#64748B]">
                              <p class="remote"> Remote </p>  
                              <p class="time"> • Full-time </p>  
                              <p class="salary">• $130,000 - $175,000 </p> 
                            </div>
                            <div>
                            <p class="not statu btn border-indigo-900 text-[#002C5C] mt-3 mb-3">${applied.status}</p>
                            <p class="notes">Build cross-platform mobile applications using React Native. Work on products used by millions of users worldwide.</p>
                            </div>
                        </div>
                    </div>

                <div class=" flex gap-6 mb-2">
                <button class="btn border-indigo-900 text-[#002C5C]">Applied</button>
                <button class="btn border-green-600 text-green-600">interview</button>
                <button class="btn border-rose-600 text-red-600">Rejected</button>
                </div>

                </div>
                
                <div class="btn mt-4 mx-10">
                    <i class="fa-regular fa-trash-can"></i>
                </div>
      `
      filteredSection.appendchild(div)
    }
}

function renderInterview (){
    filteredSection.innerHTML = ''

    for (let interview of interviewList){
        console.log(interview)
        let div = document.createElement('div')
        div.className = 'car  flex justify-baseline  rounded-xl mt-2  bg-gray-200'
        div.innerHTML =`
        <div class="space-y-6 p-6">
                    <div class="">
                        <h4 class="plantName font-bold text-xl">${interview.plantName}</h4>
                        <p class="litinName text-[#64748B]">React Native Developer</p>
                        <div class="pt-3">
                            <div class=" flex gap-2 text-[#64748B]">
                              <p class="remote"> Remote </p>  
                              <p class="time"> • Full-time </p>  
                              <p class="salary">• $130,000 - $175,000 </p> 
                            </div>
                            <div>
                            <p class="not statu btn border-indigo-900 text-[#002C5C] mt-3 mb-3">${interview.status}</p>
                            <p class="notes">Build cross-platform mobile applications using React Native. Work on products used by millions of users worldwide.</p>
                            </div>
                        </div>
                    </div>

                <div class=" flex gap-6 mb-2">
                <button class="btn border-indigo-900 text-[#002C5C]">Applied</button>
                <button class="btn border-green-600 text-green-600">interview</button>
                <button class="btn border-rose-600 text-red-600">Rejected</button>
                </div>

                </div>
                
                <div class="btn mt-4 mx-10">
                    <i class="fa-regular fa-trash-can"></i>
                </div>
      `
      filteredSection.appendchild(div)
    }
}


function renderRejectedList (){
    filteredSection.innerHTML = ''

    for (let rejected of rejectedList){
        console.log(rejected)
        let div = document.createElement('div')
        div.className = 'car  flex justify-baseline  rounded-xl mt-2  bg-gray-200'
        div.innerHTML =`
        <div class="space-y-6 p-6">
                    <div class="">
                        <h4 class="plantName font-bold text-xl">${rejected.plantName}</h4>
                        <p class="litinName text-[#64748B]">React Native Developer</p>
                        <div class="pt-3">
                            <div class=" flex gap-2 text-[#64748B]">
                              <p class="remote"> Remote </p>  
                              <p class="time"> • Full-time </p>  
                              <p class="salary">• $130,000 - $175,000 </p> 
                            </div>
                            <div>
                            <p class="not statu btn border-indigo-900 text-[#002C5C] mt-3 mb-3">${rejected.status}</p>
                            <p class="notes">Build cross-platform mobile applications using React Native. Work on products used by millions of users worldwide.</p>
                            </div>
                        </div>
                    </div>

                <div class=" flex gap-6 mb-2">
                <button class="btn border-indigo-900 text-[#002C5C]">Applied</button>
                <button class="btn border-green-600 text-green-600">interview</button>
                <button class="btn border-rose-600 text-red-600">Rejected</button>
                </div>

                </div>
                
                <div class="btn mt-4 mx-10">
                    <i class="fa-regular fa-trash-can"></i>
                </div>
      `
      filteredSection.appendchild(div)
    }
}

