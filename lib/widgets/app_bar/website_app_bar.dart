import 'package:flutter/material.dart';

import 'package:go_router/go_router.dart';
import 'package:monti_pallidi_website/media_query_helper.dart';

import 'package:monti_pallidi_website/widgets/app_bar/activities_button.dart';
import 'package:monti_pallidi_website/widgets/app_bar/book_now_button.dart';
import 'package:monti_pallidi_website/widgets/app_bar/contact_us_button.dart';
import 'package:monti_pallidi_website/widgets/app_bar/home_button.dart';
import 'package:monti_pallidi_website/widgets/app_bar/language_select.dart';
import 'package:monti_pallidi_website/widgets/app_bar/logo_group.dart';
import 'package:monti_pallidi_website/widgets/app_bar/rifugio_button.dart';

class WebsiteAppBar extends StatefulWidget {
  final GoRouterState state;
  final bool innerBoxIsScrolled;
  final TabController tabController;

  const WebsiteAppBar({
    super.key,
    required this.state,
    required this.innerBoxIsScrolled,
    required this.tabController,
  });

  @override
  State<StatefulWidget> createState() => _WebsiteAppBarState();
}

class _WebsiteAppBarState extends State<WebsiteAppBar>
    with SingleTickerProviderStateMixin {
  late final AnimationController _animationController = AnimationController(
    value: 0,
    duration: const Duration(milliseconds: 200),
    vsync: this,
  );
  late final Animation<double> _surfaceTintAnimation = CurvedAnimation(
    parent: _animationController,
    curve: const Interval(0.0, 1.0, curve: Curves.easeInOut),
  );

  @override
  void didUpdateWidget(covariant WebsiteAppBar oldWidget) {
    if (widget.innerBoxIsScrolled != oldWidget.innerBoxIsScrolled) {
      if (widget.innerBoxIsScrolled) {
        _animationController.forward();
      } else {
        _animationController.reverse();
      }
    }
    super.didUpdateWidget(oldWidget);
  }

  @override
  void dispose() {
    _animationController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final colorScheme = Theme.of(context).colorScheme;
    final mediaQuery = MediaQuery.of(context);
    final isMobile = mediaQuery.isMobile;
    final expandedHeight = mediaQuery.expandedAppBarHeight;
    final collapsedHeight = mediaQuery.collapsedAppBarHeight;

    return AnimatedBuilder(
      animation: _animationController,
      builder: (context, _) => SliverOverlapAbsorber(
        handle: NestedScrollView.sliverOverlapAbsorberHandleFor(context),
        sliver: SliverAppBar(
          backgroundColor: widget.state.fullPath == '/activities' &&
                  !widget.innerBoxIsScrolled
              ? Colors.transparent
              : colorScheme.surface,
          expandedHeight: expandedHeight,
          collapsedHeight: collapsedHeight,
          floating: false,
          pinned: true,
          forceElevated: true,
          surfaceTintColor: Color.lerp(colorScheme.surface,
              colorScheme.surfaceTint, _surfaceTintAnimation.value),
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
                                  state: widget.state,
                                  onNavigationClick: () {
                                    widget.tabController.animateTo(0);
                                  },
                                ),
                                const SizedBox(width: 16),
                                ActivitiesButton(
                                  state: widget.state,
                                  onNavigationClick: () {
                                    widget.tabController.animateTo(1);
                                  },
                                ),
                                const SizedBox(width: 16),
                                ContactUsButton(
                                  state: widget.state,
                                  onNavigationClick: () {
                                    widget.tabController.animateTo(2);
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
      ),
    );
  }
}
