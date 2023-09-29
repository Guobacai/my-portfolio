<script setup>
import { computed, inject } from 'vue'
import TimelineItem from '../components/TimelineItem.vue'

const shouldBeCompactView = inject('shouldBeCompactView')

const timelineItemMode = computed(() => shouldBeCompactView.value ? 'compact' : 'normal');
</script>

<template>
  <div class="career-life">
    <div class="career-life__timeline">
      <TimelineItem
        start-year="2015"
        end-year="Present"
        title="WhipMedia"
        sub-title="Senior Frontend Developer"
        :mode="timelineItemMode"
      >
        <p>Content Value Management Platform + WhipMedia Exchange</p>
        <ul>
          <li>Setup the webpack to build up the development environment and production bundle. The webpack has to tackle many technical stacks such as Babel, Mariontte, Vue and SASS.</li>
          <li>Upgrade and refacor one of core libraries which has more than 3000 lines of code in total. By reducing 15% code, it achieves the same features and better performance.</li>
          <li>Building the new product and new features based on Vue + Vuex eco-system.</li>
          <li>Build the tools for automating the daily work. For instance, the tagging process included many manual processes which would normally takes about 20 minutes to finish. By creating a small git command, it reduces 5 manual steps to 2 and only takes about 5 minutes.</li>
        </ul>
      </TimelineItem>
      <TimelineItem
        start-year="2014"
        end-year="2015"
        hide-end-year
        title="Engineering Solutions & Products"
        sub-title="Software Developer"
        :mode="timelineItemMode"
      >
        <p>inConcert</p>
        <ul>
          <li>Participate in collecting and analyzing the requirement from various team across the company.</li>
          <li>Design and implement the Security Visit application based on Grails, MySQL and Extjs.</li>
          <li>Write the TDD and FDD.</li>
        </ul>
      </TimelineItem>
      <TimelineItem
        start-year="2012"
        end-year="2014"
        title="New Jersey Institute of Technology"
        hide-end-year
        :mode="timelineItemMode"
      >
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
      </TimelineItem>
      <TimelineItem
        start-year="2009"
        end-year="2012"
        title="Oracle Research & Development Center (China)"
        sub-title="Software Engineer"
        hide-end-year
        :mode="timelineItemMode"
      >
        <ul>
          <li>Develop multilingual patches of PeopleSoft for global customers.</li>
          <li>Test various core module of PeopleSoft according to the release plan such as Integration Broker and PeopleTools.</li>
        </ul>
      </TimelineItem>
      <TimelineItem
        start-year="2007"
        end-year="2009"
        title="Pactera (China)"
        sub-title="PeopleSoft DBA"
        hide-end-year
        :mode="timelineItemMode"
      >
        <ul>
          <li>Build and maintain various development environments for the developers and QAs</li>
          <li>Develop automated building scripts on Linux.</li>
        </ul>
      </TimelineItem>
      <TimelineItem
        start-year="2003"
        end-year="2007"
        title="TianJin University of Technology"
        hide-end-year
        :mode="timelineItemMode"
      >
        <ul>
          <li>Master Degree in Computer Science.</li>
          <li>Passed the Oracle Certified Professional and strive to become a good DBA.</li>
        </ul>
      </TimelineItem>
    </div>
  </div>
</template>

<style scoped>
  .career-life {
    color: var(--momo-ft-color);
    padding: 20px 5px;
  }

  .career-life__side-projects {
    display: flex;
    flex-direction: column;
  }

  .career-life__summary-body {
    background-color: var(--bg-career-life-summary);
    width: 400px;
    text-align: center;
  }
</style>
