import 'dart:math';

import 'package:flutter/material.dart';

import 'package:go_router/go_router.dart';

import 'package:monti_pallidi_website/widgets/app_bar/mobile_actions.dart';
import 'package:monti_pallidi_website/widgets/app_bar/website_app_bar.dart';
import 'package:monti_pallidi_website/widgets/pages/activities/activities_page.dart';
import 'package:monti_pallidi_website/widgets/pages/contact_us/contact_us_page.dart';
import 'package:monti_pallidi_website/widgets/pages/rifugio/rifugio_page.dart';

class Pages extends StatefulWidget {
  final GoRouterState state;
  final Widget child;

  const Pages({
    super.key,
    required this.state,
    required this.child,
  });

  @override
  State<StatefulWidget> createState() => _PagesState();
}

class _PagesState extends State<Pages> with SingleTickerProviderStateMixin {
  late TabController tabController;
  late AppBarState appBarState;

  @override
  void initState() {
    super.initState();

    appBarState = AppBarState.expanded;
    tabController = TabController(
        length: 3,
        vsync: this,
        initialIndex: widget.state.fullPath == '/rifugio'
            ? 0
            : widget.state.fullPath == '/activities'
                ? 1
                : 2);

    tabController.addListener(() {
      setState(() {
        appBarState = AppBarState.expanded;
      });
    });
  }

  void updateAbbBarState(AppBarState appBarState) {
    setState(() {
      this.appBarState = appBarState;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Stack(
        children: [
          TabBarView(
            controller: tabController,
            physics: const NeverScrollableScrollPhysics(),
            children: [
              RifugioPage(onAppBarStateChanged: updateAbbBarState),
              ActivitiesPage(onAppBarStateChanged: updateAbbBarState),
              const ContactUsPage(),
            ],
          ),
          WebsiteAppBar(
            state: widget.state,
            appBarState: appBarState,
            tabController: tabController,
          ),
        ],
      ),
      endDrawer: Drawer(
        width: min(MediaQuery.of(context).size.width, 304),
        child: Builder(
          builder: (context) => MobileActions(
            state: widget.state,
            onActionClick: () {
              Scaffold.of(context).closeEndDrawer();
            },
            tabController: tabController,
          ),
        ),
      ),
    );
  }
}

enum AppBarState {
  expanded,
  hidden,
  collapsed,
}
