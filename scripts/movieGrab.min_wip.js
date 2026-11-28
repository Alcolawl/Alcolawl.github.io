function go(choice){

    $("#results").css("display", "table");  //Reveals table with results, was previously hidden via CSS

    $.get( "../csv/movielist.csv", function(input){
        var movielist = $.csv.toArrays(input);
        var link = '<a href="';
        var linkMid = '">';
        var linkEnd = "</a>";
        var output = "";
        var header = '<tr><th class="nopad" width="15%">Drunk Scale</th><th class="nopad" width="70%">Title</th><th class="nopad" width="15%">Run Time</th></tr>';

        /*if (choice == 'T'){
            // T Case -- Still need some for A [choice] and The [choice]
            var result = movielist.filter(movie => (String(movie).startsWith("A " + choice) || String(movie).startsWith("The " + choice) && !(String(movie).startsWith("The " + choice))) ); // Creates an array only matching the choice
        }*/

        // General Case -- Still need some for A [choice] and The [choice]
        var result = movielist.filter(movie => (String(movie).startsWith(choice) || String(movie).startsWith("The " + choice) || String(movie).startsWith("A " + choice))); // Creates an array only matching the choice
        //console.log(result);

        for (var count = 1; count<result.length; count++)                           // Iterate through each movie / line of csv
        {
            var title = (result[count][0])                                          // Retreive Movie's Title
            var scale = (result[count][2])                                          // Retreive Movie's Drunk Scale
            var url = (result[count][1])                                            // Retreive Movie's URL
            var runtime = (result[count][3])                                        // Retrieve Movie's Run Time
            var author = (result[count][4])                                         // Retrieve Movie's Blurb
            scale = "<td>" + scale + "</td>";                                       // <td>scale</td>
            title = "<td>" + link + url + linkMid + title + linkEnd + "</td>";      // <td><a href="url">title</a></td>
            runtime = "<td class=\"runtime\">" + runtime + "</td>";                 // <td>runtime</td>

            var rowOut = scale + title + runtime;                                   // Create and populate new row
            output = output + "<tr>" + rowOut + "</tr>";                            // Add new row to final output
        }
        
        document.getElementById("results").innerHTML = header + output;             // Output HTML results to web page
    })
}