let slika = document.getElementById("slika");

document.getElementById("preporuci").addEventListener("click", function() {

    let zanr = document.getElementById("zanr").value;
    let tip = document.getElementById("tip").value;

    if (zanr == "" || tip == "") {

        document.getElementById("rezultat").innerHTML =
        "Morate izabrati obe opcije!";

        slika.src = "";

        document.getElementById("naziv").innerHTML = "";
        document.getElementById("opis").innerHTML = "";

    }

    else if (zanr == "akcija" && tip == "uzbudljiv") {

        document.getElementById("rezultat").innerHTML =
        "Preporučujemo vam sledeći film:";

        document.getElementById("naziv").innerHTML = "Spajdermen: Novi dan";


        slika.src = "img/SMBND_Cineplexx_446x648_SRB_1.jpg";

    }
    else if (zanr == "akcija" && tip == "porodicni") {

        document.getElementById("rezultat").innerHTML =
        "Preporučujemo vam sledeći film:";

        document.getElementById("naziv").innerHTML = "Divlja noc 2";


        slika.src = "img/posterImage (1).jpg";

    }

    else if (zanr == "animirani" && tip == "zabavan") {

        document.getElementById("rezultat").innerHTML =
        "Preporučujemo vam sledeći film:";

        document.getElementById("naziv").innerHTML = "Čudovišna Mia";


        slika.src = "img/posterImage.jpg";

    }
    else if (zanr == "animirani" && tip == "porodicni") {

        document.getElementById("rezultat").innerHTML =
        "Preporučujemo vam sledeći film:";

        document.getElementById("naziv").innerHTML = "Hokus: Magično kraljevstvo";


        slika.src = "img/OHIO_DOMESTIC_TEASER_SERBIA_712px.jpg";

    }

    else if (zanr == "avantura" && tip == "zabavan") {

        document.getElementById("rezultat").innerHTML =
        "Preporučujemo vam sledeći film:";

        document.getElementById("naziv").innerHTML = "Džumandži: Otvoreni svet";

        slika.src = "img/JM3_Totem_4x5_SRB_712px.png";

    }
    else if (zanr == "avantura" && tip == "porodicni") {

        document.getElementById("rezultat").innerHTML =
        "Preporučujemo vam sledeći film:";

        document.getElementById("naziv").innerHTML = "Džumandži: Otvoreni svet";

        slika.src = "img/JM3_Totem_4x5_SRB_712px.png";

    }
    else if (zanr == "avantura" && tip == "uzbudljiv") {

        document.getElementById("rezultat").innerHTML =
        "Preporučujemo vam sledeći film:";

        document.getElementById("naziv").innerHTML = "Ebenezer - Božićna Priča";

        slika.src = "img/posterImage (2).jpg";

    }

    else if (zanr == "komedija" && tip == "zabavan") {

        document.getElementById("rezultat").innerHTML =
        "Preporučujemo vam sledeći film:";

        document.getElementById("naziv").innerHTML = "Divlja noć 2";

        slika.src = "img/posterImage (1).jpg";

    }
    else if (zanr == "komedija" && tip == "porodicni") {

        document.getElementById("rezultat").innerHTML =
        "Preporučujemo vam sledeći film:";

        document.getElementById("naziv").innerHTML = "Ebenezer - Božićna Priča";

        slika.src = "img/posterImage (2).jpg";

    }

    else if (zanr == "triler" && tip == "uzbudljiv") {

        document.getElementById("rezultat").innerHTML =
        "Preporučujemo vam sledeći film:";

        document.getElementById("naziv").innerHTML = "Crna kugla";


        slika.src = "img/Keyart - La Bola Negra_712px (1).jpg";

    }
    else if (zanr == "triler" && tip == "porodicni") {

        document.getElementById("rezultat").innerHTML =
        "Preporučujemo vam sledeći film:";

        document.getElementById("naziv").innerHTML = "Godina nulta: Hristovo rođenje";


        slika.src = "img/B1_ZERO_AD_FINAL_SRB446_1.jpg";

    }

    else if (zanr == "animirani" && tip == "uzbudljiv") {

        document.getElementById("rezultat").innerHTML =
        "Preporučujemo vam sledeći film:";

        document.getElementById("naziv").innerHTML = "Mačak u šeširu";

        slika.src = "img/B1_CATHAT_MAIN_SRB_712px446.jpg";

    }

    else {

        document.getElementById("rezultat").innerHTML =
        "Nemamo preporuku za izabranu kombinaciju. Pokušajte ponovo!";

        document.getElementById("naziv").innerHTML = "";

        slika.src = "";

    }

});
