function Tombol(props) {

function klikTombol() {
    alert('Tombol di klik')
  }
  return (<button onClick={klikTombol}>Click  {props.siapa}</button>)
}

export default Tombol