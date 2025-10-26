var haslo = "";
var dlugosc;
var haslo1 = "";
var bledy = 0;
var timer1=0;
var iloschasel=100;
var hasla=new Array(iloschasel);
hasla[0]="bez pracy nie ma kołaczy";
hasla[1]="kto pod kim dołki kopie ten sam w nie wpada";
hasla[2]="Henryk Sienkiewicz";
hasla[3]="Nie wszystko złoto co się świeci";
hasla[4]="Adam Mickiewicz";
hasla[5]="Tańcowała igła z nitką";
hasla[6]="Ogniem i Mieczem";
hasla[7]="Wyspa Robinsona";
hasla[8]="Tajemniczy ogród";
hasla[9]="Pan Tadeusz";
hasla[10]="W pustyni i w puszczy";
hasla[11]="Jan Kochanowski";
hasla[12]="Warszawska syrenka";
hasla[13]="Narodowe Święto niepodległości";
hasla[14]="Bitwa pod Grunwaldem";
hasla[15]="O psie który jeździł koleją";
hasla[16]="Idzie Grześ przez wieś";
hasla[17]="Morze Bałtyckie";
hasla[18]="Niesamowite przygody dziesięciu skarpetek";
hasla[19]="w marcu jak w garncu";
hasla[20]="Głodnemu chleb na myśli";
hasla[21]="Nie samym chlebem człowiek żyje";
hasla[22]="Nie z każdej mąki będzie chleb";
hasla[23]="egzamin trzecioklasisty";
hasla[24]="Piotrków Trybunalski";
hasla[25]="Komisarz Aleks";
hasla[26]="gimnastyka korekcyjna";
hasla[27]="bezpieczne zabawy";
hasla[28]="telefon komórkowy";
hasla[29]="Drzewo do samego nieba";
hasla[30]="Maria Konopnicka";
hasla[31]="Księżniczka na ziarnku grochu";
hasla[32]="Piosenka o głąbie kapuścianym";
hasla[33]="Gdzie kucharek sześć tam nie ma co jeść";
hasla[34]="Kraków, miasto królów";
hasla[35]="Stary człowiek i morze";
hasla[36]="Złota rybka";
hasla[37]="Kopciuszek";
hasla[38]="Królowa śniegu";
hasla[39]="Dzieci z Bullerbyn";
hasla[40]="Czerwony Kapturek";
hasla[41]="Brzechwa dzieciom";
hasla[42]="Akademia Pana Kleksa";
hasla[43]="Góry Stołowe";
hasla[44]="Bieszczady";
hasla[45]="Morskie Oko";
hasla[46]="Zakopane, stolica gór";
hasla[47]="Wrocław, miasto krasnali";
hasla[48]="Warszawa, stolica Polski";
hasla[49]="Gdańsk, perła Bałtyku";
hasla[50]="Zamek w Malborku";
hasla[51]="Księżycowa kraina";
hasla[52]="Złoty pociąg";
hasla[53]="Wieliczka, kopalnia soli";
hasla[54]="Słowacki, romantyk";
hasla[55]="Karkonosze, góry tajemnic";
hasla[56]="Światła miasta";
hasla[57]="Cicha noc, święta noc";
hasla[58]="Zakochany kundel";
hasla[59]="Królewna Śnieżka i siedmiu krasnoludków";
hasla[60]="Dama z łasiczką";
hasla[61]="Kot w butach";
hasla[62]="Królik Bugs";
hasla[63]="Kaczor Donald";
hasla[64]="Myszka Miki i przyjaciele";
hasla[65]="Władca Pierścieni";
hasla[66]="Hobbit, czyli tam i z powrotem";
hasla[67]="Gwiezdne wojny";
hasla[68]="Harry Potter i Kamień Filozoficzny";
hasla[69]="";
hasla[70]="Titanic, statek marzeń";
hasla[71]="Avatar, inny świat";
hasla[72]="Piraci z Karaibów";
hasla[73]="Król Lew, krąg życia";
hasla[74]="Shrek, zielony ogr";
hasla[75]="Auta, błyskawica McQueen";
hasla[76]="Toy Story, zabawki do boju!";
hasla[77]="Cicha woda brzegi rwie";
hasla[78]="Dzwonnik z Notre Dame";
hasla[79]="Księżniczka i żaba";
hasla[80]="Alicja w Krainie Czarów";
hasla[81]="Piotruś Pan";
hasla[82]="101 dalmatyńczyków";
hasla[83]="Księga dżungli";
hasla[84]="";
hasla[85]="";
hasla[86]="";
hasla[87]="Pinokio, drewniany chłopiec";
hasla[88]="Królewna Śnieżka i siedmiu krasnoludków";
hasla[89]="Jaś i Małgosia";
hasla[90]="Czerwony Kapturek";
hasla[91]="Trzy świnki";
hasla[92]="Kot w butach";
hasla[93]="Calineczka";
hasla[94]="Dzieci z Bullerbyn";
hasla[95]="";
hasla[96]="";
hasla[97]="";
hasla[98]="Muminki";
hasla[99]="Kubuś Puchatek";

function wypiszhaslo()
{
	document.getElementById("plansza").innerHTML = haslo1;
}
function wypiszhaslo1()
{
	haslo=haslo.toUpperCase();
	dlugosc = haslo.length;
	for(i=0;i<dlugosc;i++)
    {	
    if(haslo.charAt(i) == " " ) haslo1+=" ";
	else haslo1+="_";
    }
    document.getElementById("plansza").innerHTML = haslo1;
    start();	
}
var litery="AĄBCĆDEĘFGHIJKLŁMNŃOÓPQRSŚTUVWXYZŻŹ,.:;_-?"
function start()
{
	var tresc_diva="";
	for(i=0;i<42;i++)
	{
		tresc_diva = tresc_diva + '<div id="lit'+i+'" class="litera" onclick="sprawdz('+i+')">'+litery.charAt(i)+'</div> ';
		if((i+1)%7==0) tresc_diva+='<div style="clear:both;"></div>';
	}
	document.getElementById("alfabet").innerHTML=tresc_diva;
}
String.prototype.ustawznak = function(miejsce,znak)
{
if(miejsce>this.length-1) return this.toString();
else return this.substr(0,miejsce) + znak + this.substr(miejsce+1);
}
function sprawdz(nr)
{
	var trafiona=false;
	for(i=0;i<dlugosc;i++)
	{
		if(haslo.charAt(i)==litery.charAt(nr))
		{
			haslo1 = haslo1.ustawznak(i,litery.charAt(nr));
			trafiona= true;
		}
		
	}
	if(trafiona==true)
	{
	var ident="lit" +nr;
	document.getElementById(ident).style.background="#006600";
	document.getElementById(ident).style.color="#00C000";
	document.getElementById(ident).style.border="3px solid #00C000";
	document.getElementById(ident).style.cursor="default";
	wypiszhaslo();	
    }
	else
	{	
	bledy++;
	var ident="lit" +nr;
	document.getElementById(ident).style.background="#330000";
	document.getElementById(ident).style.color="#C00000";
	document.getElementById(ident).style.border="3px solid #C00000";
	document.getElementById(ident).style.cursor="default";
	document.getElementById(ident).setAttribute("onclick",";");
	document.getElementById("szubienica").innerHTML=' <img src="img/s'+bledy+'.jpg" alt="" />';
	}
	if(bledy>=9) 
	{
	document.getElementById("alfabet").innerHTML='<center>PRZEGRANA!</center><br/><center> Prawidłowe hasło to:</center><br/><center>'+haslo+'</center><br/><br/><span class="reset1" onclick="location.reload()">JESZCZE RAZ</span>';	
	}
	if(haslo == haslo1)
	{
	document.getElementById("alfabet").innerHTML='gratulacje, wygrałeś!<br/><br/><span class="reset" onclick="location.reload()">JESZCZE RAZ</span>';		
	}
}
function przycisk()
{	
    clearTimeout(timer1);
	haslo=document.getElementById("haslo2").value;
    haslo = haslo.toUpperCase();

    // Sprawdzamy każdy znak w haśle
    for (let i = 0; i < haslo.length; i++) {
        // Jeśli litera nie jest zawarta w stringu litery, zwracamy false
        if (litery.indexOf(haslo[i]) === -1) {
        alert("W haśle występują znaki które nie są dozwolone.");        
		return 0;
        }
    }

	wypiszhaslo1();
}
function pokazywanie()
{
	if(document.getElementById("haslo2").value.length<3 )
	{
		document.getElementById("przycisk").className="przyc1";
		document.getElementById("przycisk").setAttribute("onclick","");
	}
	else 
	{
		document.getElementById("przycisk").className="przyc2";
		document.getElementById("przycisk").setAttribute("onclick","przycisk()");
	}
	timer1=setTimeout("pokazywanie()",50);
}
function losowanie()
{
	haslo=hasla[Math.floor(Math.random()*iloschasel)];
	if(haslo=="")
	{
		losowanie();
	}
	else wypiszhaslo1();
}
 function togglePasswordVisibility() {
      var passwordInput = document.getElementById("haslo2");
      var passwordCheckbox = document.getElementById("showPassword");

      if (passwordCheckbox.checked) {
        passwordInput.type = "text";
      } else {
        passwordInput.type = "password";
      }
    }
	
function dozwznak1()
{
	document.getElementById("dozwznak").innerHTML = 'Dozwolone znaki: <br/>' + litery;
}
function dozwznak0()
{
	document.getElementById("dozwznak").innerHTML = "";
}