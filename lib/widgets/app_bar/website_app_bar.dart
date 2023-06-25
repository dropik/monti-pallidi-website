import 'package:flutter/material.dart';

import 'package:go_router/go_router.dart';

import 'package:monti_pallidi_website/widgets/app_bar/activities_button.dart';
import 'package:monti_pallidi_website/widgets/app_bar/book_now_button.dart';
import 'package:monti_pallidi_website/widgets/app_bar/contact_us_button.dart';
import 'package:monti_pallidi_website/widgets/app_bar/home_button.dart';
import 'package:monti_pallidi_website/widgets/app_bar/language_select.dart';
import 'package:monti_pallidi_website/widgets/app_bar/logo_group.dart';
import 'package:monti_pallidi_website/widgets/app_bar/rifugio_button.dart';

class WebsiteAppBar extends StatelessWidget {
  final GoRouterState state;
  final bool isMobile;
  final bool innerBoxIsScrolled;
  final TabController tabController;

  const WebsiteAppBar({
    super.key,
    required this.state,
    required this.innerBoxIsScrolled,
    required this.tabController,
    this.isMobile = false,
  });

  @override
  Widget build(BuildContext context) {
    final colorScheme = Theme.of(context).colorScheme;

    return SliverOverlapAbsorber(
      handle: NestedScrollView.sliverOverlapAbsorberHandleFor(context),
      sliver: SliverAppBar(
        backgroundColor: colorScheme.surface,
        expandedHeight: !isMobile ? 220 : 150,
        collapsedHeight: !isMobile ? 137 : 93,
        floating: false,
        pinned: true,
        forceElevated: innerBoxIsScrolled,
        automaticallyImplyLeading: false,
        leading: Container(),
        title: Container(),
        excludeHeaderSemantics: true,
        actions: [Builder(builder: (context) => Container())],
        centerTitle: true,
        flexibleSpace: FlexibleSpaceBar(
          centerTitle: true,
          expandedTitleScale: 1,
          title: Padding(
            padding: const EdgeInsets.only(top: 16),
            child: Column(
              mainAxisSize: MainAxisSize.max,
              children: [
                Expanded(
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    crossAxisAlignment: CrossAxisAlignment.center,
                    children: [
                      const LogoGroup(),
                      ConstrainedBox(
                        constraints: BoxConstraints(
                            maxWidth: MediaQuery.of(context).size.width -
                                (!isMobile ? 400 : 0)),
                        child: Wrap(
                          crossAxisAlignment: WrapCrossAlignment.center,
                          children: [
                            if (!isMobile) ...[
                              const HomeButton(),
                              const SizedBox(width: 16),
                              RifugioButton(
                                state: state,
                                onNavigationClick: () {
                                  tabController.animateTo(0);
                                },
                              ),
                              const SizedBox(width: 16),
                              ActivitiesButton(
                                state: state,
                                onNavigationClick: () {
                                  tabController.animateTo(1);
                                },
                              ),
                              const SizedBox(width: 16),
                              ContactUsButton(
                                state: state,
                                onNavigationClick: () {
                                  tabController.animateTo(2);
                                },
                              ),
                              const SizedBox(width: 16),
                              const LanguageSelect(),
                              const SizedBox(width: 32),
                              const BookNowButton(),
                              const SizedBox(width: 64),
                            ] else ...[
                              DrawerButton(
                                onPressed: () {
                                  Scaffold.of(context).openEndDrawer();
                                },
                              ),
                              const SizedBox(width: 16),
                            ],
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
