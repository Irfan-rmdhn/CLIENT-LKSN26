const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
svg.style.backgroundColor = 'grey'
svg.style.width = '100%'
svg.style.height = '100%'
const container = document.querySelector('.svg-svg')


const garisLuar = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
garisLuar.setAttribute('width', 1351)
garisLuar.setAttribute('height', 825)
garisLuar.setAttribute('x', 1)
garisLuar.setAttribute('y', 0)
garisLuar.setAttribute('stroke', 'white')
garisLuar.setAttribute('fill', 'green')
garisLuar.setAttribute('stroke-width', '2')
svg.appendChild(garisLuar)

const lengkungPenalti = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
lengkungPenalti.setAttribute('cx', 220)
lengkungPenalti.setAttribute('cy', 400)
lengkungPenalti.setAttribute('fill', 'none')
lengkungPenalti.setAttribute('stroke', 'white')
lengkungPenalti.setAttribute('stroke-width', '2')
lengkungPenalti.setAttribute('r', 70)
svg.appendChild(lengkungPenalti)

const penalti2 = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
penalti2.setAttribute('width', 250)
penalti2.setAttribute('height', 500)
penalti2.setAttribute('x', 1)
penalti2.setAttribute('y', 150)
penalti2.setAttribute('fill', 'green')
penalti2.setAttribute('stroke', 'white')
penalti2.setAttribute('stroke-width', '2')
svg.appendChild(penalti2)

const penalti = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
penalti.setAttribute('width', 100)
penalti.setAttribute('height', 300)
penalti.setAttribute('x', 0)
penalti.setAttribute('y', 250)
penalti.setAttribute('fill', 'none')
penalti.setAttribute('stroke', 'white')
penalti.setAttribute('stroke-width', '2')
svg.appendChild(penalti)

const titikPenalti = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
titikPenalti.setAttribute('cx', 170)
titikPenalti.setAttribute('cy', 400)
titikPenalti.setAttribute('r', 5)
titikPenalti.setAttribute('fill', 'white')
svg.appendChild(titikPenalti)



const line = document.createElementNS('http://www.w3.org/2000/svg', 'line')
line.setAttribute('y1', 0)
line.setAttribute('x1', container.clientWidth / 2)
line.setAttribute('y2', 825)
line.setAttribute('x2', container.clientWidth / 2)
line.setAttribute('stroke', 'white')
line.setAttribute('stroke-width', 2)
svg.appendChild(line)

const bulatTengah = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
bulatTengah.setAttribute('cx', container.clientWidth / 2)
bulatTengah.setAttribute('cy', 400)
bulatTengah.setAttribute('stroke', 'white')
bulatTengah.setAttribute('stroke-width', '2')
bulatTengah.setAttribute('fill', 'none')
bulatTengah.setAttribute('r', 100)
svg.appendChild(bulatTengah)

const titikTengah = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
titikTengah.setAttribute('cx', container.clientWidth / 2)
titikTengah.setAttribute('cy', 400)
titikTengah.setAttribute('stroke', 'white')
titikTengah.setAttribute('stroke-width', 2)
titikTengah.setAttribute('fill', 'white')
titikTengah.setAttribute('r', 5)
svg.appendChild(titikTengah)

const lengkungPenaltiKanan = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
lengkungPenaltiKanan.setAttribute('cx', 1120)
lengkungPenaltiKanan.setAttribute('cy', 400)
lengkungPenaltiKanan.setAttribute('fill', 'none')
lengkungPenaltiKanan.setAttribute('stroke', 'white')
lengkungPenaltiKanan.setAttribute('stroke-width', '2')
lengkungPenaltiKanan.setAttribute('r', 70)
svg.appendChild(lengkungPenaltiKanan)

const penalti2Kanan = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
penalti2Kanan.setAttribute('width', 250)
penalti2Kanan.setAttribute('height', 500)
penalti2Kanan.setAttribute('x', 1102)
penalti2Kanan.setAttribute('y', 150)
penalti2Kanan.setAttribute('fill', 'green')
penalti2Kanan.setAttribute('stroke', 'white')
penalti2Kanan.setAttribute('stroke-width', '2')
svg.appendChild(penalti2Kanan)

const penaltiKanan = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
penaltiKanan.setAttribute('width', 100)
penaltiKanan.setAttribute('height', 300)
penaltiKanan.setAttribute('x', 1255)
penaltiKanan.setAttribute('y', 250)
penaltiKanan.setAttribute('fill', 'none')
penaltiKanan.setAttribute('stroke', 'white')
penaltiKanan.setAttribute('stroke-width', '2')
svg.appendChild(penaltiKanan)

const titikPenaltiKanan = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
titikPenaltiKanan.setAttribute('cx', 1190)
titikPenaltiKanan.setAttribute('cy', 400)
titikPenaltiKanan.setAttribute('r', 5)
titikPenaltiKanan.setAttribute('fill', 'white')
svg.appendChild(titikPenaltiKanan)







const tools = document.querySelectorAll('.tool')
let toolact = 'None'
const toolText = document.querySelector('footer span')
tools.forEach(tool => {
    tool.addEventListener('click', (e) => {
        if (tool.dataset.tool == toolact) {
            tools.forEach(element => {
                element.classList.remove('toolAct')
            });
            toolact = 'None'
            toolText.textContent = toolact
        } else if (toolact == 'None') {
            tools.forEach(element => {
                element.classList.remove('toolAct')
                toolact = 'None'
            });
            toolText.textContent = tool.dataset.tool.toUpperCase()
            tool.classList.add('toolAct')
            toolact = tool.dataset.tool
        } else if (toolact !== 'None') {
            tools.forEach(element => {
                element.classList.remove('toolAct')
                toolact = 'None'
            });
            toolText.textContent = tool.dataset.tool.toUpperCase()
            tool.classList.add('toolAct')
            toolact = tool.dataset.tool
        }
        console.log(toolact);

    })
})
// document.body.addEventListener('wheel',(e)=>{
//     console.log(e.deltaY);

//     e.preventDefault()
// },{passive : false})

const formasi = {
    '4-3-3': {
        2: { x: 265, y: 140 },
        3: { x: 265, y: 325 },
        4: { x: 265, y: 470 },
        5: { x: 265, y: 660 },
        6: { x: 585, y: 250 },
        7: { x: 585, y: 400 },
        8: { x: 585, y: 550 },
        9: { x: 900, y: 150 },
        10: { x: 900, y: 400 },
        11: { x: 900, y: 650 },
    },
    '4-4-2': {
        2: { x: 265, y: 140 },
        3: { x: 265, y: 325 },
        4: { x: 265, y: 470 },
        5: { x: 265, y: 660 },
        6: { x: 585, y: 140 },
        7: { x: 585, y: 325 },
        8: { x: 585, y: 470 },
        9: { x: 585, y: 660 },
        10: { x: 785, y: 250 },
        11: { x: 785, y: 550 },
        
    },
    '4-5-1': {
        2: { x: 300, y: 140 },
        3: { x: 265, y: 325 },
        4: { x: 265, y: 470 },
        5: { x: 300, y: 660 },
        6: { x: 585, y: 140 },
        7: { x: 495, y: 325 },
        8: { x: 495, y: 470 },
        9: { x: 585, y: 660 },
        10: { x: 585, y: 400 },
        11: { x: 700, y: 400 },
    },
    '3-5-2': {
        2: { x: 300, y: 250 },
        3: { x: 300, y: 400 },
        4: { x: 300, y: 550 },
        5: { x: 585, y: 140 },
        6: { x: 495, y: 325 },
        7: { x: 495, y: 470 },
        8: { x: 585, y: 660 },
        9: { x: 585, y: 400 },
        10: { x: 685, y: 325 },
        11: { x: 685, y: 470 },
    },
}

function renderFormation(formasis) {
    const data = formasi[formasis]

    document.querySelectorAll('.player').forEach(item => {
        item.remove()
    })
    const colorsquad = document.querySelectorAll('#squadclr')
    colorsquad[0].style.border = '3px solid white'
    console.log();

    Object.entries(data).forEach((item) => {
        const bulat = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
        bulat.setAttribute('fill', 'red')
        colorsquad.forEach(color => {
            color.addEventListener('click', () => {
                bulat.setAttribute('fill', color.classList[0])

                colorsquad.forEach(ite => {
                    ite.style.border = 'none'
                })
                color.style.border = '3px solid white'
            })
        })

        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text')
        console.log(item[1].x);
        text.textContent = item[0]
        text.setAttribute('text-anchor', 'middle')
        text.setAttribute('x', item[1].x)
        text.setAttribute('fill', 'white')
        text.setAttribute('y', item[1].y + 5)
        text.setAttribute('font-size', 15)
        text.classList.add('player')

        bulat.classList.add('player')
        bulat.setAttribute('cx', item[1].x)
        bulat.setAttribute('cy', item[1].y)
        bulat.setAttribute('r', 15)
        bulat.setAttribute('stroke', 'white')
        bulat.setAttribute('stroke-width', 2)
        svg.appendChild(bulat)
        svg.appendChild(text)





        const kiper1 = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
        kiper1.setAttribute('x', 80)
        kiper1.setAttribute('rx', 5)
        kiper1.setAttribute('y', 385)
        kiper1.setAttribute('width', 30)
        kiper1.setAttribute('height', 30)
        kiper1.setAttribute('fill', 'orange')
        kiper1.setAttribute('stroke', 'white')
        kiper1.setAttribute('stroke-width', 3)

        const textKiper1 = document.createElementNS('http://www.w3.org/2000/svg', 'text')
        textKiper1.textContent = '1'
        textKiper1.setAttribute('text-anchor', 'middle')
        textKiper1.setAttribute('x', 95)
        textKiper1.setAttribute('font-family', 'Verdana,sans-serif')
        textKiper1.setAttribute('y', 405)
        svg.appendChild(kiper1)
        svg.appendChild(textKiper1)

        const kiper2 = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
        kiper2.setAttribute('x', 1240)
        kiper2.setAttribute('rx', 5)
        kiper2.setAttribute('y', 385)
        kiper2.setAttribute('width', 30)
        kiper2.setAttribute('height', 30)
        kiper2.setAttribute('fill', 'orange')
        kiper2.setAttribute('stroke', 'white')
        kiper2.setAttribute('stroke-width', 3)

        const textKiper2 = document.createElementNS('http://www.w3.org/2000/svg', 'text')
        textKiper2.textContent = '1'
        textKiper2.setAttribute('text-anchor', 'middle')
        textKiper2.setAttribute('x', 1254)
        textKiper2.setAttribute('font-family', 'Verdana,sans-serif')
        textKiper2.setAttribute('y', 405)
        svg.appendChild(kiper2)
        svg.appendChild(textKiper2)

    })

}
const bulat = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
const text = document.createElementNS('http://www.w3.org/2000/svg', 'text')
text.textContent = 1
text.setAttribute('text-anchor', 'middle')
text.setAttribute('x', 400)
text.setAttribute('fill', 'white')
text.setAttribute('y', 650 + 5)
text.setAttribute('font-size', 15)

bulat.setAttribute('cx', 450)
bulat.setAttribute('cy', 400)
bulat.setAttribute('r', 15)
bulat.setAttribute('fill', 'blue')
bulat.setAttribute('stroke', 'white')
bulat.setAttribute('stroke-width', 2)
svg.appendChild(bulat)
svg.appendChild(text)


const formateSquad = document.querySelector('.formation-home')
formateSquad.addEventListener('change', (e) => {
    console.log(e.target.value);

    renderFormation(e.target.value)
})

container.appendChild(svg)