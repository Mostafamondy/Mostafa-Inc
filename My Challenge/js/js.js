  $('.omg').click(function () {
        $(this).attr('tabindex', 1).focus();
        $(this).toggleClass('active');
        $(this).find('.dropdown-select').slideToggle(300);
    });
    $('.omg').focusout(function () {
        $(this).removeClass('active');
        $(this).find('.dropdown-select').slideUp(300);
    });
    $('.omg .dropdown-select li').click(function () {
        $(this).parents('.omg').find('span').text($(this).text());
 
    });
/*End Dropdown Menu*/
$(function () {
    'use strict';
    $('.pass').on('focusout' ,function (){
        $(this).css('opacity','0')
        if ($(this).val() !='' ) {
            $(this).css('opacity','0');
        } else {
            $(this).css('has-data');
        }
    });
}); 

new WOW().init();

//

var my ='Hello guys ! I am Mustafa Mondy Hussein a student in the second grade of high school from Egypt', 
     
i = 0

onload = function(){
    'use strict'
    var typeWriter = setInterval(function(){
        document.getElementById('mine').textContent += my[i]
        i = i + 1;
        if( i > my.length - 1){
            clearInterval(typeWriter)
        }
    },200)
}



var myInput = document.getElementById('id'),
    myArea = document.getElementById('area'),
    myEmail = document.getElementById('email'),
    myCell = document.getElementById('cell')


    myInput.onfocus = function(){
        'use strict'
        this.setAttribute('data-place',this.getAttribute('placeholder'))
    
        this.setAttribute('placeholder' , ' ')
    }
    myInput.onblur = function(){
        'use strict'
        this.setAttribute('placeholder',this.getAttribute('data-place'))
    
        this.setAttribute('data-place' , ' ')
      }
myArea.onfocus = function(){
    'use strict'
    this.setAttribute('data-place',this.getAttribute('placeholder'))

    this.setAttribute('placeholder' , ' ')
}
myArea.onblur = function(){
    'use strict'
    this.setAttribute('placeholder',this.getAttribute('data-place'))

    this.setAttribute('data-place' , ' ')
}
myEmail.onfocus = function(){
    'use strict'
    this.setAttribute('data-place',this.getAttribute('placeholder'))

    this.setAttribute('placeholder' , ' ')
}
myEmail.onblur = function(){
    'use strict'
    this.setAttribute('placeholder',this.getAttribute('data-place'))

    this.setAttribute('data-place' , ' ')
}

myCell.onfocus = function(){
    'use strict'
    this.setAttribute('data-place',this.getAttribute('placeholder'))

    this.setAttribute('placeholder' , ' ')
}
myCell.onblur = function(){
    'use strict'
    this.setAttribute('placeholder',this.getAttribute('data-place'))

    this.setAttribute('data-place' , ' ')
  }