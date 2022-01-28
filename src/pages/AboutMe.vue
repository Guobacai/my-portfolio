<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  console.log('mounted:')
})
</script>

<template>
  <div class='about-me'>
    <div class="about-me__career-life">
      <div class="career-life__experience">
        <p>
          <a>WhipMedia</a>
        </p>
        <p>Content Value Management Platform + WhipMedia Exchange</p>
        <ul>
          <li>Setup the webpack to build up the development environment and production bundle. The webpack has to tackle many technical stacks such as Babel, Mariontte, Vue and SASS.</li>
          <li>Upgrade and refacor one of core libraries which has more than 3000 lines of code in total. By reducing 15% code, it achieves the same features and better performance.</li>
          <li>Building the new product and new features based on Vue + Vuex eco-system.</li>
          <li>Build the tools for automating the daily work. For instance, the tagging process included many manual processes which would normally takes about 20 minutes to finish. By creating a small git command, it reduces 5 manual steps to 2 and only takes about 5 minutes.</li>
        </ul>
        <p>
          <a>Engineering Solutions && Products</a>
        </p>
        <p>inConcert</p>
        <ul>
          <li>Participate in collecting and analyzing the requirement from various team across the company.</li>
          <li>Design and implement the Security Visit application based on Grails, MySQL and Extjs.</li>
          <li>Write the TDD and FDD.</li>
        </ul>
        <p>
          <a>New Jersey Institute of Technology</a>
        </p>
        <ul>
          <li>Master Degree in Computer Science.</li>
          <li>
            <p>Work in the University Computing Service Department as linux programmer and techinical assistant.</p>
            <ul>
              <li>Upgrading the Tomcat from 5.0 to 7.0 and make sure they are co-existed.</li>
              <li>Write new shell script (tcsh and bash) to provide new serivce to user.</li>
              <li>Refacotor existing shell scripts such as the login shell.</li>
            </ul>
          </li>
          <li>XSearch - A web-based XML seach engine. Comparing to the traditional XML query langauge, user can do search without knowing the exact structure of the XML life.
            <ul>
              <li>Build by Java + JSP</li>
              <li>Use SAX to parse the XML file and generate the index in MySQL.</li>
              <li>Use multiple algorithms to evaluate the results and return to the user according to the ranking.</li>
            </ul>
          </li>
        </ul>
        <div class="about-me__journey">
          <div class="about-me__country-flag fib fi-cn"></div>
          <img src="../assets/plane.png" class="about-me__plane" />
          <div class="about-me__country-flag fib fi-us"></div>
        </div>
        <p>
          <a>Oracle Research & Development Center (China)</a>
        </p>
        <ul>
          <li>Develop multilingual patches of PeopleSoft for global customers.</li>
          <li>Test various core module of PeopleSoft according to the release plan such as Integration Broker and PeopleTools.</li>
        </ul>
        <p>
          <a>Pactera (China)</a>
        </p>
        <ul>
          <li>Build and maintain various development environments for the developers and QAs</li>
          <li>Develop automated building scripts on Linux.</li>
        </ul>
        <p>
          <a>TianJin University of Technology</a>
        </p>
        <ul>
          <li>Master Degree in Computer Science.</li>
          <li>Passed the Oracle Certified Professional and strive to become a good DBA.</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
  @import 'flag-icons/css/flag-icons.css';

  .about-me__top {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    background-color: #0b64e0;
  }

  .about-me__career-life {
    display: flex;
  }

  .career-life__experience {
  }

  .about-me__journey {
    display: flex;
    justify-content: space-between;
  }

  .about-me__country-flag {
    height: 64px;
    width: 64px;
  }

  .about-me__plane {
    position: absolute;
    animation-name: fly;
    animation-duration: 5s;
    animation-iteration-count: infinite;
  }

  @keyframes fly {
    from {
      left: 128px;
    }

    to {
      left: calc(100% - 64px);
    }
  }
</style>
