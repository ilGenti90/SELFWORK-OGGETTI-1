let Antonio ={
    'nome': 'Antonio',
    'cognome': 'Gentile',
    'eta': 35,
    'presentati': function(){
        console.log(`Ciao, mi chiamo ${this.nome} ${this.cognome} e ho ${this.eta} anni.`);
    }
}
Antonio.presentati();