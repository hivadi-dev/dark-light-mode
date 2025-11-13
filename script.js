const _main = document.querySelector('main')
const click = document.querySelector('span')
let mode = true
function togglestate() {
    if (mode) {
        _main.classList.add('dark')
        click.innerHTML = '<i class="ri-sun-line"></i>'
    } else {

        _main.classList.remove('dark')
        click.innerHTML = '<i class="ri-moon-line"></i>'
    }
    mode = !mode

}