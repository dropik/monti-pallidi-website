import 'dart:math';

import 'package:flutter/material.dart';

import 'package:go_router/go_router.dart';

import 'package:monti_pallidi_website/media_query_helper.dart';
import 'package:monti_pallidi_website/widgets/app_bar/mobile_actions.dart';
import 'package:monti_pallidi_website/widgets/app_bar/website_app_bar.dart';
import 'package:monti_pallidi_website/widgets/pages/activities/activities_page.dart';
import 'package:monti_pallidi_website/widgets/pages/contact_us/contact_us_page.dart';
import 'package:monti_pallidi_website/widgets/pages/rifugio/rifugio_page.dart';

class PageBase extends StatefulWidget {
  final GoRouterState state;
  final Widget child;

  const PageBase({
    super.key,
    required this.state,
    required this.child,
  });

  @override
  State<StatefulWidget> createState() => _PageBaseState();
}

class _PageBaseState extends State<PageBase>
    with SingleTickerProviderStateMixin {
  late TabController tabController;

  @override
  void initState() {
    super.initState();

    tabController = TabController(
        length: 3,
        vsync: this,
        initialIndex: widget.state.fullPath == '/rifugio'
            ? 0
            : widget.state.fullPath == '/activities'
                ? 1
                : 2);
  }

  @override
  Widget build(BuildContext context) {
    final isMobile = MediaQuery.of(context).isMobile;
    return Scaffold(
      body: NestedScrollView(
        headerSliverBuilder: (context, innerBoxIsScrolled) => [
          WebsiteAppBar(
            state: widget.state,
            isMobile: isMobile,
            innerBoxIsScrolled: innerBoxIsScrolled,
            tabController: tabController,
          ),
        ],
        body: TabBarView(
          controller: tabController,
          children: const [
            RifugioPage(),
            ActivitiesPage(),
            ContactUsPage(),
          ],
        ),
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
